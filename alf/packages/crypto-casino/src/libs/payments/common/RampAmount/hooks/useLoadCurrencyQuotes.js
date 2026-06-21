import { useCallback, useEffect } from 'react';
import {
  paymentsActions,
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw';
import { useGetCryptoRates } from '../../../hooks/useGetCryptoRates';

const { SET_CRYPTO_LIMITS } = paymentsActions;

export const useLoadCurrencyQuotes = () => {
  const { providers } = usePaymentsStore(STORE_PROPS.PAYMENT_SERVICES);
  const { getQuotes, quotesInfo, isLoading } = useGetCryptoRates();

  const fetchQuotes = useCallback(
    async ({ fiatCurrency, cryptoCurrency, amount }) => {
      await getQuotes({
        side: 'BUY',
        fiatCurrency,
        cryptoCurrency,
        amount,
        providerIds: providers.map(({ providerId }) => providerId)
      });
    },
    [getQuotes, providers]
  );

  useEffect(() => {
    if (quotesInfo) {
      SET_CRYPTO_LIMITS(quotesInfo);
    }
  }, [quotesInfo]);

  return { getQuotes: fetchQuotes, isLoading };
};
