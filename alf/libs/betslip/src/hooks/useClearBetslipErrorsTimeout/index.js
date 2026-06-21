import { useEffect } from 'react';
import { betslipActions, useBetslipStore } from '../../store';

const HIDING_ERRORS_TO_EXCLUDE = [1001];
const CLEAR_ERRORS_TIMEOUT = 5000;

const excludeBasketHidingErrors = (errors = []) => {
  const filteredErrors = errors.filter(
    (e) => !HIDING_ERRORS_TO_EXCLUDE.includes(e.c)
  );

  return {
    errors: filteredErrors,
    basketErrorCodes: filteredErrors.map(({ code }) => code)
  };
};

const { SET_BASKET_ERRORS } = betslipActions;

export const useClearBetslipErrorsTimeout = () => {
  const basketErrors = useBetslipStore('basketErrors');

  useEffect(() => {
    let timeoutId;

    if (
      basketErrors?.basketErrorCodes?.some((code) =>
        HIDING_ERRORS_TO_EXCLUDE.includes(code)
      )
    ) {
      timeoutId = setTimeout(() => {
        const newErrors = excludeBasketHidingErrors(basketErrors.errors);
        SET_BASKET_ERRORS(newErrors);
      }, CLEAR_ERRORS_TIMEOUT);
    }

    return () => clearTimeout(timeoutId);
  }, [basketErrors]);
};
