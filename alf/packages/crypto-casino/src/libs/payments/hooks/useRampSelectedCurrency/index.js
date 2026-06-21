import { useCallback, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import {
  PAYMENT_TYPES,
  useGetCustomPaymentService
} from '@namespace/payments-sw';

export const useRampSelectedCurrency = ({ isCrypto }) => {
  const { fiat: fiatCurrencies = [] } = useGetCustomPaymentService(
    isCrypto ? PAYMENT_TYPES.SELL_CRYPTO : PAYMENT_TYPES.BUY_CRYPTO
  );

  const defaultFiat = fiatCurrencies[0]?.currency;
  const defaultCrypto = 'BTC';
  const defaultCurrency = isCrypto ? defaultCrypto : defaultFiat;

  const { watch, setValue } = useFormContext();
  const currencyFieldName = isCrypto ? 'cryptoCurrency' : 'fiatCurrency';
  const selectedCurrency = watch(currencyFieldName);

  const selectCurrency = useCallback(
    (currency) => {
      setValue(currencyFieldName, currency);
    },
    [currencyFieldName, setValue]
  );

  useEffect(() => {
    if (!selectedCurrency && defaultCurrency) {
      selectCurrency(defaultCurrency);
    }
  }, [defaultCurrency, selectCurrency, selectedCurrency]);

  return { selectedCurrency, selectCurrency };
};
