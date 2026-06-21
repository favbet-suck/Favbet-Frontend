import { useCallback } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { formatErrorMessage } from '@namespace/payments-sw';

const PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL = 'accounting_error_148';

export const useWithdrawHandlers = () => {
  const { t } = useI18n();
  const { payments } = useOtherSettings();
  const { transactionNotifications = {} } = payments;
  const { notificationDuration = 5 } = transactionNotifications;

  const { errorNotification, customNotification } = useNotifications();

  const getErrorMsg = useCallback(
    (code: string) => t(formatErrorMessage(code)),
    [t]
  );

  const onSuccess = useCallback(() => {
    customNotification({
      notificationType: NOTIFICATION_TYPES.TRANSACTION_RESULT,
      notificationProps: {
        status: 'pending',
        type: 'WITHDRAWAL'
      },
      timeout: notificationDuration * 1000
    });
  }, [customNotification, notificationDuration]);

  const onError = useCallback(
    (errorCode: string) => {
      if (errorCode === PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL) {
        customNotification({
          notificationType: NOTIFICATION_TYPES.WITHDRAWAL_LIMIT,
          timeout: null
        });
        return;
      }
      errorNotification(getErrorMsg(errorCode));
    },
    [customNotification, errorNotification, getErrorMsg]
  );

  return {
    onSuccess,
    onError
  };
};
