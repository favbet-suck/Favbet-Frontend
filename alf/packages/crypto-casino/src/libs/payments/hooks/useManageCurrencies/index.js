import { useMemo, useState } from 'react';
import { isEmpty } from 'lodash-es';
import {
  PAYMENT_TYPES,
  useGetCustomPaymentService
} from '@namespace/payments-sw';

export const useManageCurrencies = (isCrypto, paymentCurrencyList = []) => {
  const { fiat = [], data: cryptoCurrenciesData = {} } =
    useGetCustomPaymentService(
      isCrypto ? PAYMENT_TYPES.SELL_CRYPTO : PAYMENT_TYPES.BUY_CRYPTO
    );
  const [searchTerm, setSearchTerm] = useState('');
  const lowercaseSearchTerm = searchTerm.toLowerCase();
  const actualFiat = !isEmpty(paymentCurrencyList) ? paymentCurrencyList : fiat;

  const filteredFiat = useMemo(
    () =>
      !isCrypto
        ? actualFiat.filter((item) => {
            const combinedValue =
              `${item.symbol} ${item.name} ${item.currency}`.toLowerCase();
            return combinedValue.includes(lowercaseSearchTerm);
          })
        : actualFiat,
    [actualFiat, isCrypto, lowercaseSearchTerm]
  );

  const filteredCrypto = useMemo(() => {
    const crypto = Object.values(cryptoCurrenciesData) || [];
    return isCrypto
      ? crypto.filter((item) => {
          const combinedValue =
            `${item.currencyCode} ${item.currencyCodeText || ''}`.toLowerCase();
          return combinedValue.includes(lowercaseSearchTerm);
        })
      : crypto;
  }, [isCrypto, lowercaseSearchTerm, cryptoCurrenciesData]);
  const cryptoCurrencies = useMemo(() => {
    const seen = new Set();
    return filteredCrypto.filter(({ currencyCode }) => {
      if (seen.has(currencyCode)) {
        return false;
      }
      seen.add(currencyCode);
      return true;
    });
  }, [filteredCrypto]);

  return {
    fiatCurrencies: filteredFiat,
    cryptoCurrencies,
    setSearchTerm,
    searchTerm
  };
};
