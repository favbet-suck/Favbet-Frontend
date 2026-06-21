import { useCallback, useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { TransactionStatus } from '../../types/common';
import { useMicrotransactionStatusHandler } from '../useMicrotransactionStatusHandler';
import { useTransactionStatusHandler } from '../useTransactionStatusHandler';

export const useTransactionUpdatedEvent = () => {
  const { transactionStatusHandler } = useTransactionStatusHandler();
  const { microtransactionStatusHandler } = useMicrotransactionStatusHandler();
  const { payments } = useOtherSettings();
  const { transactionNotifications, microtransactionNotifications } =
    payments ?? {};

  const { enabled: isTransactionNotificationsEnabled } =
    transactionNotifications ?? {};
  const { enabled: isMicrotransactionNotificationsEnabled } =
    microtransactionNotifications ?? {};

  const callback = useCallback(
    (response: { data: TransactionStatus }) => {
      if (isTransactionNotificationsEnabled) {
        transactionStatusHandler(response);
      }
      if (isMicrotransactionNotificationsEnabled) {
        microtransactionStatusHandler(response);
      }
    },
    [
      isMicrotransactionNotificationsEnabled,
      isTransactionNotificationsEnabled,
      microtransactionStatusHandler,
      transactionStatusHandler
    ]
  );

  useEffect(() => {
    if (
      isTransactionNotificationsEnabled ||
      isMicrotransactionNotificationsEnabled
    ) {
      socketSubscribe({
        name: 'transaction_updated',
        types: ['transaction_updated'],
        callback
      });
    }

    return () => {
      socketUnsubscribe('transaction_updated');
    };
  }, [
    isTransactionNotificationsEnabled,
    isMicrotransactionNotificationsEnabled,
    callback
  ]);
};
