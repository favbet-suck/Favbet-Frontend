import { useEffect, useRef } from 'react';
import { isEmpty, isNumber, isUndefined } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useDebounce, usePrevious } from '@namespace/helpers';
import { convertToEURByRates } from '../../utils';

export const useDepositAmountChangedLog = ({
  method,
  paymentType,
  currency,
  currencyToDeposit,
  ratesByEUR,
  currentAmount,
  countOfSuccessfulDeposits,
  country
}) => {
  const changeSourceRef = useRef(null);
  const debouncedAmount = useDebounce(Number(currentAmount) || 0, 300);
  const previousAmount = usePrevious(debouncedAmount);
  const previousAmountNum = !isUndefined(previousAmount)
    ? Number(previousAmount)
    : null;

  const onChangeLog = (source) => {
    changeSourceRef.current = source;
  };

  useEffect(() => {
    // Skip if this is the initial mount or the debounced value hasn't changed
    if (isUndefined(previousAmount) || debouncedAmount === previousAmountNum) {
      return;
    }
    // Determine change source: if ref is set, use it, otherwise it's manual input
    const changeSource = changeSourceRef?.current || 'manual';

    if (
      method &&
      currency &&
      paymentType &&
      !isEmpty(ratesByEUR) &&
      isNumber(countOfSuccessfulDeposits)
    ) {
      const previousAmountInEUR = convertToEURByRates(
        previousAmountNum,
        ratesByEUR,
        currency
      );

      const newAmountInEUR = convertToEURByRates(
        debouncedAmount,
        ratesByEUR,
        currency
      );

      logAction(LOG_ACTIONS.DEPOSIT_AMOUNT_CHANGED, {
        payment_method: method,
        payment_type: paymentType,
        previous_amount: previousAmountNum,
        new_amount: debouncedAmount,
        deposit_currency: currencyToDeposit || currency,
        deposit_count: Number(countOfSuccessfulDeposits) ? 'STD' : 'FTD',
        previous_amount_in_eur: previousAmountInEUR,
        new_amount_in_eur: newAmountInEUR,
        change_source: changeSource,
        country,
        ...(currencyToDeposit ? { convertation_currency: currency } : {})
      });

      changeSourceRef.current = null;
    }
  }, [
    debouncedAmount,
    previousAmountNum,
    previousAmount,
    currency,
    ratesByEUR,
    method,
    countOfSuccessfulDeposits,
    paymentType,
    country,
    changeSourceRef,
    currencyToDeposit
  ]);

  return { onChangeLog };
};
