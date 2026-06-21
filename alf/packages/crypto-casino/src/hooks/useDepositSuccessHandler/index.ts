import { useCallback } from 'react';
import type { TransactionStatus } from '@namespace/payments-sw';
import { useMatchPaths } from '@namespace/router';
import { WALLET_TYPE } from '@namespace/user';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { logDepositSuccessEvent } from '../../utils/logDepositSuccessEvent';

const { SET_WALLET_CURRENCY, INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS } =
  userActions;

export const useDepositSuccessHandler = () => {
  const countOfSuccessfulDeposits = useUserStore('countOfSuccessfulDeposits');
  const isGamePage = !!useMatchPaths([
    `/:service/show-game/:provider/:gameCode`,
    `/:service/launch/:provider/:gameCode`
  ]);

  const depositSuccessHandler = useCallback(
    (data: TransactionStatus) => {
      logDepositSuccessEvent({ ...data, countOfSuccessfulDeposits });

      INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS();

      if (!isGamePage) {
        SET_WALLET_CURRENCY({
          currency: data.currency,
          walletType: WALLET_TYPE.CRYPTO
        });
      }
    },
    [
      countOfSuccessfulDeposits,
      INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS,
      isGamePage,
      SET_WALLET_CURRENCY
    ]
  );

  return depositSuccessHandler;
};
