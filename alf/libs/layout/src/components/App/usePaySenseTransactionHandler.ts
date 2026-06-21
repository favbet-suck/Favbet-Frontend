import { useCallback, useEffect } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { useAddSearchParams, useSearchParams } from '@namespace/router';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';

const TRANSACTION_TYPES = {
  DEPOSIT: 'DEPOSIT',
  WITHDRAWAL: 'WITHDRAWAL'
} as const;
const TRANSACTION_STATUS = {
  COMPLETED: 'completed',
  CANCELED: 'canceled',
  PENDING: 'pending'
} as const;

interface TransactionStatus {
  transaction_id: number;
  type: (typeof TRANSACTION_TYPES)[keyof typeof TRANSACTION_TYPES];
  status: (typeof TRANSACTION_STATUS)[keyof typeof TRANSACTION_STATUS];
  amount: string;
  currency: string;
}

export const usePaySenseTransactionHandler = () => {
  const { successNotification } = useNotifications();
  const { popup } = useSearchParams();
  const addSearchParams = useAddSearchParams();
  const { payments = {} } = useOtherSettings();
  const { isSubscribePaySenseNotifications = false } = payments;
  const { t } = useI18n();

  const closeQuickDepositModal = useCallback(() => {
    if (popup === 'quickDeposit') {
      addSearchParams({ popup: undefined });
    }
  }, [popup, addSearchParams]);

  const transactionStatusHandler = useCallback(
    ({ data }: { data: TransactionStatus }) => {
      if (
        data.type === TRANSACTION_TYPES.DEPOSIT &&
        data.status === TRANSACTION_STATUS.COMPLETED
      ) {
        closeQuickDepositModal();
        successNotification(t('web.paysense.dep.successful'));
      }
    },
    [closeQuickDepositModal, successNotification, t]
  );

  useEffect(() => {
    if (isSubscribePaySenseNotifications) {
      socketSubscribe({
        name: 'transaction_updated',
        types: ['transaction_updated'],
        callback: transactionStatusHandler
      });

      return () => {
        socketUnsubscribe('transaction_updated');
      };
    }

    return () => {};
  }, [transactionStatusHandler, isSubscribePaySenseNotifications]);
};
