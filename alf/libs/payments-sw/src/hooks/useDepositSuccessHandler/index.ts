import { useCallback } from 'react';
import { userActions, useUserStore } from '@namespace/user/src/store';
import type { TransactionStatus } from '../../types/common';
import { logDepositSuccessEvent } from '../../utils/logDepositSuccessEvent';

const { INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS } = userActions;

export const useDepositSuccessHandler = () => {
  const countOfSuccessfulDeposits = useUserStore('countOfSuccessfulDeposits');

  const depositSuccessHandler = useCallback(
    async (data: TransactionStatus) => {
      logDepositSuccessEvent({ ...data, countOfSuccessfulDeposits });
      INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS();
    },
    [INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS, countOfSuccessfulDeposits]
  );

  return depositSuccessHandler;
};
