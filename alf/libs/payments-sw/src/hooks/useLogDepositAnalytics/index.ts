import { useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import { DEPOSIT_STATUSES, LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  getSessionStorageValue,
  removeSessionStorageItem,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { PAYMENT_SERVICE_IDS } from '../../constants';
import { DepositData } from '../../types/common';

type PropsType = {
  depositStatus: string;
  isSuccessPage?: boolean;
  logDepositData?: DepositData;
};

const parseId = (id: unknown): number | null => {
  const parsed = typeof id === 'number' ? id : Number(id);
  return Number.isNaN(parsed) ? null : parsed;
};

const normalizeToIdArray = (value: number | number[]): number[] => {
  return Array.isArray(value) ? value : [value];
};

const getPaymentServiceKey = (id: unknown): string | undefined => {
  const numericId = parseId(id);
  if (numericId === null) {
    return undefined;
  }

  return Object.entries(PAYMENT_SERVICE_IDS).find(([, ids]) =>
    normalizeToIdArray(ids).includes(numericId)
  )?.[0];
};

export const useLogDepositAnalytics = () => {
  return useCallback(
    ({ depositStatus, isSuccessPage = true, logDepositData }: PropsType) => {
      const depositData =
        logDepositData ||
        getSessionStorageValue<DepositData>(SESSION_STORAGE_KEYS.DEPOSIT_DATA);
      if (!isEmpty(depositData) && isSuccessPage) {
        const {
          userId,
          serviceId,
          amount,
          transactionId,
          prevCountOfSuccessfulDeposits,
          currency
        } = depositData;

        const isFTD = prevCountOfSuccessfulDeposits === 0;

        const payload = {
          deposit_count:
            depositStatus === DEPOSIT_STATUSES.COMPLETED
              ? prevCountOfSuccessfulDeposits + 1
              : prevCountOfSuccessfulDeposits,
          payment_type: serviceId ? getPaymentServiceKey(serviceId) : '',
          depositStatus,
          payment_type_id: serviceId,
          userId,
          transaction_id: transactionId,
          deposit_type: isFTD ? 'FTD' : 'noFTD',
          amount,
          currency
        };

        logAction(LOG_ACTIONS.DEPOSIT_SUCCESS_PAGE, payload);
        removeSessionStorageItem(SESSION_STORAGE_KEYS.DEPOSIT_DATA);
      }
    },
    []
  );
};
