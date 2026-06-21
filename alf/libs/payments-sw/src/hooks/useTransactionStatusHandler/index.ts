import { useCallback, useEffect, useRef } from 'react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useI18n, useLocation } from '@namespace/i18n';
import {
  NOTIFICATION_TYPES,
  notificationsActions,
  useNotifications,
  useNotificationsStore
} from '@namespace/notifications';
import { useNavigate } from '@namespace/router';
import { HOOK_NAMES, useHookFromPartnerConfig } from '@namespace/themes';
import { userActions, useStatuses } from '@namespace/user/src/store';
import { useDepositSuccessHandler as defaultUseDepositSuccessHandler } from '../useDepositSuccessHandler';
import { useLogDepositAnalytics } from '../useLogDepositAnalytics';

export const TRANSACTION_TYPES = {
  DEPOSIT: 'DEPOSIT',
  WITHDRAWAL: 'WITHDRAWAL',
  CARD_VERIFY: 'card_verify'
} as const;
export const TRANSACTION_STATUS = {
  COMPLETED: 'completed',
  CANCELED: 'canceled',
  PENDING: 'pending'
} as const;

const { removeNotification } = notificationsActions;
const { INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS } = userActions;

interface TransactionStatus {
  transaction_id: number;
  type: (typeof TRANSACTION_TYPES)[keyof typeof TRANSACTION_TYPES];
  status: (typeof TRANSACTION_STATUS)[keyof typeof TRANSACTION_STATUS];
  amount: string;
  currency: string;
}

const PENDING_TRANSACTION_STATUS = 'pending'; // TODO: not the same as TRANSACTION_STATUS.PENDING?

export const useTransactionStatusHandler = () => {
  const logDepositAnalytics = useLogDepositAnalytics();
  const notifications = useNotificationsStore('notifications');
  const { search } = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(search);
  const depositResult = queryParams.get('depositResult');
  const {
    errorNotification,
    successNotification,
    customNotification,
    infoNotification,
    warningNotification
  } = useNotifications();
  const useDepositSuccessHandler = useHookFromPartnerConfig(
    defaultUseDepositSuccessHandler,
    HOOK_NAMES.USE_DEPOSIT_SUCCESS_HANDLER
  );

  const { t } = useI18n();
  const { payments, registration } = useOtherSettings();
  const { navigateBalanceOnCompletion } = registration ?? {};

  const depositSuccessHandler = useDepositSuccessHandler();

  const {
    transactionNotifications = {},
    isNavigateToBalanceOnCompletionForNotVerified = false
  } = payments;
  const {
    enabled,
    isInfoNotificationTypeForPendingTransaction = false,
    notificationDuration = 5,
    pendingNotificationDelay = 3,
    type: notificationType
  } = transactionNotifications;

  const { isNotVerified }: { isNotVerified: boolean } = useStatuses();
  const { profilePage } = useGeneralRoutes();

  const timeoutId = useRef<ReturnType<typeof setTimeout>>(undefined);

  const shouldRedirectToProfile = useCallback(
    (status: string) => {
      if (isNotVerified && isNavigateToBalanceOnCompletionForNotVerified) {
        return false;
      }

      if (!isNotVerified || !navigateBalanceOnCompletion) {
        return false;
      }

      if (status === 'completed' || status === 'pending') {
        navigate(profilePage);

        return true;
      }

      return false;
    },
    [
      isNotVerified,
      navigate,
      navigateBalanceOnCompletion,
      profilePage,
      isNavigateToBalanceOnCompletionForNotVerified
    ]
  );

  const redirectAfterDeposit = useCallback(
    (status: string) => {
      if (shouldRedirectToProfile(status)) {
        navigate(profilePage);
      }
    },
    [shouldRedirectToProfile, navigate, profilePage]
  );

  useEffect(() => {
    if (depositResult && enabled && notificationType === 'custom') {
      const showNotification = () => {
        customNotification({
          notificationType: NOTIFICATION_TYPES.TRANSACTION_RESULT,
          timeout: notificationDuration * 1000,
          notificationProps: {
            status: depositResult,
            isInProfile: shouldRedirectToProfile(depositResult)
          }
        });
      };

      if (depositResult === PENDING_TRANSACTION_STATUS) {
        timeoutId.current = setTimeout(
          showNotification,
          pendingNotificationDelay * 1000
        );
      } else {
        logDepositAnalytics({ depositStatus: TRANSACTION_STATUS.COMPLETED });
        showNotification();
      }
    }
  }, [
    depositResult,
    customNotification,
    enabled,
    pendingNotificationDelay,
    notificationDuration,
    notificationType
  ]);

  useEffect(() => {
    if (depositResult && enabled && notificationType !== 'custom') {
      const notificationHandlers: Record<string, () => void> = {
        [TRANSACTION_STATUS.COMPLETED]: () => {
          successNotification(t('web.toasters.deposit_credited'));
          logDepositAnalytics({ depositStatus: TRANSACTION_STATUS.COMPLETED });
          INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS();
        },
        [TRANSACTION_STATUS.PENDING]: () => {
          if (isInfoNotificationTypeForPendingTransaction) {
            infoNotification(t('web.toasters.deposit_pending'));
          } else {
            warningNotification(t('web.toasters.deposit_pending'));
          }
        },
        [TRANSACTION_STATUS.CANCELED]: () => {
          errorNotification(t('web.toasters.deposit_rejected'));
        }
      };

      const showNotification = notificationHandlers[depositResult];

      if (showNotification) {
        if (depositResult === PENDING_TRANSACTION_STATUS) {
          timeoutId.current = setTimeout(
            showNotification,
            pendingNotificationDelay * 1000
          );
        } else {
          showNotification();
        }
      }
    }
  }, [
    depositResult,
    enabled,
    pendingNotificationDelay,
    notificationType,
    successNotification,
    infoNotification,
    warningNotification,
    errorNotification,
    logDepositAnalytics
  ]);

  const defaultTransactionStatusHandler = useCallback(
    ({ data }: { data: TransactionStatus }) => {
      const { type, status } = data;

      if (timeoutId.current) {
        clearTimeout(timeoutId.current);
      }

      if (
        type === TRANSACTION_TYPES.DEPOSIT &&
        status === TRANSACTION_STATUS.COMPLETED
      ) {
        depositSuccessHandler(data);
        logDepositAnalytics({ depositStatus: status });
        successNotification(t('web.toasters.deposit_credited'));
      }

      if (
        type === TRANSACTION_TYPES.DEPOSIT &&
        status === TRANSACTION_STATUS.PENDING
      ) {
        if (isInfoNotificationTypeForPendingTransaction) {
          infoNotification(t('web.toasters.deposit_pending'));
        } else {
          warningNotification(t('web.toasters.deposit_pending'));
        }
      }

      if (
        type === TRANSACTION_TYPES.DEPOSIT &&
        status === TRANSACTION_STATUS.CANCELED
      ) {
        errorNotification(t('web.toasters.deposit_rejected'));
      }

      if (
        type === TRANSACTION_TYPES.WITHDRAWAL &&
        status === TRANSACTION_STATUS.COMPLETED
      ) {
        successNotification(t('web.toasters.withdrawal_released'));
      }

      if (
        type === TRANSACTION_TYPES.WITHDRAWAL &&
        status === TRANSACTION_STATUS.CANCELED
      ) {
        errorNotification(t('web.toasters.withdrawal_rejected'));
      }

      if (type === TRANSACTION_TYPES.DEPOSIT) {
        redirectAfterDeposit(data.status);
      }
    },
    [
      depositSuccessHandler,
      successNotification,
      warningNotification,
      errorNotification,
      redirectAfterDeposit,
      logDepositAnalytics,
      t
    ]
  );

  const customTransactionStatusHandler = useCallback(
    ({ data }: { data: TransactionStatus }) => {
      const { status, type } = data;

      if (timeoutId.current) {
        clearTimeout(timeoutId.current);
      }

      const isTransactionResultNotificationActive = notifications.some(
        (notification) =>
          notification.notificationType ===
          NOTIFICATION_TYPES.TRANSACTION_RESULT
      );

      if (isTransactionResultNotificationActive) {
        removeNotification(NOTIFICATION_TYPES.TRANSACTION_RESULT);
      }

      customNotification({
        notificationType: NOTIFICATION_TYPES.TRANSACTION_RESULT,
        timeout: notificationDuration * 1000,
        notificationProps: {
          status,
          type,
          isInProfile: shouldRedirectToProfile(data.status)
        }
      });

      if (type === 'DEPOSIT') {
        redirectAfterDeposit(data.status);

        if (
          data.type === TRANSACTION_TYPES.DEPOSIT &&
          data.status === TRANSACTION_STATUS.COMPLETED
        ) {
          logDepositAnalytics({
            depositStatus: data.status
          });
        }
      }
    },
    [
      customNotification,
      notificationDuration,
      shouldRedirectToProfile,
      redirectAfterDeposit,
      logDepositAnalytics,
      notifications
    ]
  );

  useEffect(() => {
    if (depositResult) {
      redirectAfterDeposit(depositResult);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [depositResult]);

  return {
    transactionStatusHandler:
      notificationType === 'custom'
        ? customTransactionStatusHandler
        : defaultTransactionStatusHandler
  };
};
