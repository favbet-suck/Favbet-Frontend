import { useContext, useEffect, useRef } from 'react';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { useMatchPaths } from '@namespace/router';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { type SocketMessage } from '@namespace/socket/src/types';
import { useGetCurrentCurrency } from '@namespace/user/src/store';
import { BS_BONUSES_NOTIFICATION_TYPES } from '../../constants';
import {
  ProposedBonusType,
  PwbNotificationType,
  WageredBonusType
} from '../../types';

type CreditedToWalletData = {
  currency: string;
  amount: string;
};

type PendingMessage = {
  data: ProposedBonusType | WageredBonusType | CreditedToWalletData;
  event: PwbNotificationType['type'] | 'preWagerBonusCreditedToWallet';
};

const isPendingMessage = (message: SocketMessage): message is PendingMessage =>
  Boolean(message.event && message.data);

export const usePWBBonusesNotifications = (isSiteSettingsReady: boolean) => {
  const {
    isPreWagerBonusesEnabled = false,
    isAutoClose = true,
    isAllowPwbNotificationsOnSuccessDepositPage = true
  } = useOtherSettings();
  const { t } = useI18n();
  const [settings]: [{ generalRoutes?: { successfulDeposit?: string } }?] =
    useContext(SiteSettingsContext);
  const { successfulDeposit = '' } = settings?.generalRoutes || {};
  const { customNotification, successNotification } = useNotifications();
  const selectedCurrency = useGetCurrentCurrency();
  const pendingMessages = useRef<PendingMessage[]>([]);

  const isSuccessfulDepositPage = useMatchPaths([successfulDeposit]);

  const isAllowedToShowNotifications =
    isAllowPwbNotificationsOnSuccessDepositPage
      ? true
      : !isSuccessfulDepositPage;

  // FYI: need to subscribe before site settings are ready to avoid race condition (socket event already fired but we weren't listening yet)
  useEffect(() => {
    socketSubscribe({
      name: BS_BONUSES_NOTIFICATION_TYPES.PROPOSED,
      types: [BS_BONUSES_NOTIFICATION_TYPES.PROPOSED],
      callback: (message: SocketMessage) => {
        if (!isPendingMessage(message)) {
          return;
        }

        const { data, event } = message;
        if (
          isSiteSettingsReady &&
          isPreWagerBonusesEnabled &&
          isAllowedToShowNotifications
        ) {
          customNotification({
            timeout: isAutoClose ? 10000 : null,
            notificationType: NOTIFICATION_TYPES.PWB_BONUSES_NOTIFICATION,
            notificationProps: { type: event, data }
          });
        } else {
          // Site settings not ready, store message for later processing
          pendingMessages.current.push({ data, event });
        }
      }
    });

    socketSubscribe({
      name: BS_BONUSES_NOTIFICATION_TYPES.WAGERED,
      types: [BS_BONUSES_NOTIFICATION_TYPES.WAGERED],
      callback: (message: SocketMessage) => {
        if (!isPendingMessage(message)) {
          return;
        }

        const { data, event } = message;
        if (
          isSiteSettingsReady &&
          isPreWagerBonusesEnabled &&
          isAllowedToShowNotifications
        ) {
          customNotification({
            timeout: isAutoClose ? 10000 : null,
            notificationType: NOTIFICATION_TYPES.PWB_BONUSES_NOTIFICATION,
            notificationProps: { type: event, data }
          });
        } else {
          // Site settings not ready, store message for later processing
          pendingMessages.current.push({ data, event });
        }
      }
    });

    return () => {
      socketUnsubscribe(BS_BONUSES_NOTIFICATION_TYPES.PROPOSED);
      socketUnsubscribe(BS_BONUSES_NOTIFICATION_TYPES.WAGERED);
    };
  }, [
    isSiteSettingsReady,
    isPreWagerBonusesEnabled,
    isAutoClose,
    customNotification,
    isAllowedToShowNotifications
  ]);

  useEffect(() => {
    socketSubscribe({
      name: BS_BONUSES_NOTIFICATION_TYPES.CREDITED_TO_WALLET,
      types: [BS_BONUSES_NOTIFICATION_TYPES.CREDITED_TO_WALLET],
      callback: (message: SocketMessage) => {
        if (!isPendingMessage(message)) {
          return;
        }

        const { data, event } = message;
        if (
          isSiteSettingsReady &&
          isPreWagerBonusesEnabled &&
          isAllowedToShowNotifications
        ) {
          if (
            selectedCurrency &&
            'currency' in data &&
            'amount' in data &&
            selectedCurrency !== data.currency
          ) {
            successNotification(
              t('web.bonuses.changewallet.notification', [
                data.amount,
                data.currency
              ])
            );
          }
        } else {
          // Site settings not ready, store message for later processing
          pendingMessages.current.push({ data, event });
        }
      }
    });

    return () => {
      socketUnsubscribe(BS_BONUSES_NOTIFICATION_TYPES.CREDITED_TO_WALLET);
    };
  }, [
    isAllowedToShowNotifications,
    isPreWagerBonusesEnabled,
    isSiteSettingsReady,
    selectedCurrency,
    successNotification,
    t
  ]);

  // Process pending messages when site settings become ready
  useEffect(() => {
    if (
      isSiteSettingsReady &&
      pendingMessages.current.length > 0 &&
      isAllowedToShowNotifications
    ) {
      pendingMessages.current.forEach(({ data, event }) => {
        if (isPreWagerBonusesEnabled) {
          customNotification({
            timeout: isAutoClose ? 10000 : null,
            notificationType: NOTIFICATION_TYPES.PWB_BONUSES_NOTIFICATION,
            notificationProps: { type: event, data }
          });
        }
      });

      pendingMessages.current = [];
    }
  }, [
    isSiteSettingsReady,
    isPreWagerBonusesEnabled,
    isAutoClose,
    customNotification,
    isAllowedToShowNotifications
  ]);
};
