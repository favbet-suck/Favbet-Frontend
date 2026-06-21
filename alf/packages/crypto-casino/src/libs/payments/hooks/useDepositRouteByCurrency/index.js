import { useCallback } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { useGetCurrentCurrency } from '@namespace/user/src/store';
import { useGetAnyTypeCurrencyValue } from '../useGetAnyTypeCurrencyValue';

export const useDepositRouteByCurrency = () => {
  const { deposit } = useGeneralRoutes();

  const currentCurrency = useGetCurrentCurrency();
  const getAnyTypeCurrencyValue = useGetAnyTypeCurrencyValue();

  const getDepositRoute = useCallback(
    (currency) => {
      const selectedCurrency = currency || currentCurrency;

      const { fiatCurrencyValue, cryptoCurrencyValue } =
        getAnyTypeCurrencyValue(selectedCurrency);

      const bonusCurrency = fiatCurrencyValue || cryptoCurrencyValue;

      return `${deposit}${selectedCurrency && bonusCurrency ? `?bonusCurrency=${bonusCurrency}` : ''}`;
    },
    [currentCurrency, deposit, getAnyTypeCurrencyValue]
  );

  return { getDepositRoute };
};
