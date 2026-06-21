import { useCallback, useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  DEMO_MODE,
  IHUB_NOTIFICATION_TYPES,
  REAL_MODE
} from '@namespace/games';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { useAddSearchParams, useSearchParams } from '@namespace/router';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import {
  useIsFreeToPlayUser,
  useIsLoggedIn,
  useUserInfoLoaded
} from '@namespace/user/src/store';

const IHUB_NOTIFICATION = 'ihub_notification';
const LOW_BALANCE = 'low_balance';
const QUICK_DEPOSIT_POPUP = 'quickDeposit';
const TRANSACTION_UPDATED = 'transaction_updated';

interface HubNotificationData {
  type: keyof typeof IHUB_NOTIFICATION_TYPES;
}

interface HubNotification {
  data: HubNotificationData;
  event: 'ihub_notification';
  message_id: string;
  service: 'ihub';
  timestamp: number;
  version: number;
}

type HandleIHubNotification = (payload: HubNotification) => void;

interface TransactionStatus {
  type: string;
  status: string;
  amount: string;
  currency: string;
}

export const useGameQuickDeposit = () => {
  const { customNotification } = useNotifications();
  const { playMode = DEMO_MODE, popup } = useSearchParams();
  const addSearchParams = useAddSearchParams();

  const isLoggedInUser = useIsLoggedIn();
  const { userInfoLoaded } = useUserInfoLoaded();
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const { quickDepositNotificationOnGamePageConfig = {} } = useOtherSettings();
  const { isShowQuickDepositNotification = false } =
    quickDepositNotificationOnGamePageConfig;

  const isUnavailableToPlay =
    !isFreeToPlayUser &&
    playMode === REAL_MODE &&
    isLoggedInUser &&
    userInfoLoaded;

  const closeQuickDepositPopup = useCallback(() => {
    if (popup === QUICK_DEPOSIT_POPUP) {
      addSearchParams({ popup: undefined });
    }
  }, [popup, addSearchParams]);

  const handleTransactionUpdated = useCallback(
    async ({ data }: { data: TransactionStatus }) => {
      const { type, status } = data;

      if (type === 'deposit' && status === 'completed') {
        closeQuickDepositPopup();
      }
    },
    [closeQuickDepositPopup]
  );

  const handleShowQuickDepositNotification = useCallback(() => {
    customNotification({
      timeout: null,
      notificationProps: {
        message: ''
      },
      notificationType: NOTIFICATION_TYPES.QUICK_DEPOSIT
    });
  }, [customNotification]);

  const handleIHubNotification: HandleIHubNotification = useCallback(
    ({ data }) => {
      if (data?.type === LOW_BALANCE) {
        if (popup !== QUICK_DEPOSIT_POPUP) {
          addSearchParams({ popup: QUICK_DEPOSIT_POPUP });
        }
      }
    },
    [addSearchParams, popup]
  );

  useEffect(() => {
    if (!isShowQuickDepositNotification || isUnavailableToPlay) {
      return undefined;
    }

    if (popup === QUICK_DEPOSIT_POPUP) {
      handleShowQuickDepositNotification();
    }

    socketSubscribe({
      name: IHUB_NOTIFICATION,
      types: [IHUB_NOTIFICATION],
      callback: handleIHubNotification
    });

    socketSubscribe({
      name: TRANSACTION_UPDATED,
      types: [TRANSACTION_UPDATED],
      callback: handleTransactionUpdated
    });

    return () => {
      socketUnsubscribe(IHUB_NOTIFICATION);
      socketUnsubscribe(TRANSACTION_UPDATED);
    };
  }, [isShowQuickDepositNotification, popup, isUnavailableToPlay]);
};
