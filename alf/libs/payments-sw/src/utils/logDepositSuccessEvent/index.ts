import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { TransactionStatus } from '../../types/common';

export const logDepositSuccessEvent = async (
  data: TransactionStatus & { countOfSuccessfulDeposits: number }
) => {
  const { currency: depositCurrency, amount: depositAmount } = data;

  logAction(LOG_ACTIONS.DEPOSIT_SUCCESS, {
    amount: depositAmount,
    currency: depositCurrency
  });
};
