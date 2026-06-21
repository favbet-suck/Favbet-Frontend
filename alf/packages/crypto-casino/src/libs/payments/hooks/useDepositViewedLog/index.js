import { useEffect } from 'react';
import { isNumber } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { convertToEURByRates } from '../../utils';

const depositCountValues = {
  STD: 'STD',
  FTD: 'FTD'
};

export const useDepositViewedLog = ({
  method,
  paymentType,
  defaultAmount,
  ratesByEUR,
  currency,
  countOfSuccessfulDeposits,
  country
}) => {
  useEffect(() => {
    if (
      method &&
      currency &&
      paymentType &&
      isNumber(countOfSuccessfulDeposits) &&
      (ratesByEUR || method === 'crypto')
    ) {
      const defaultAmountInEUR = convertToEURByRates(
        defaultAmount,
        ratesByEUR,
        currency
      );

      logAction(LOG_ACTIONS.DEPOSIT_AMOUNT_VIEWED, {
        payment_method: method,
        payment_type: paymentType,
        default_amount: defaultAmount || 0,
        default_amount_in_eur: defaultAmountInEUR,
        deposit_count: Number(countOfSuccessfulDeposits)
          ? depositCountValues.STD
          : depositCountValues.FTD,
        deposit_currency: currency,
        country
      });
    }
  }, [
    currency,
    defaultAmount,
    ratesByEUR,
    method,
    countOfSuccessfulDeposits,
    paymentType,
    country
  ]);
};
