import { useCallback, useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { EXCHANGE_DIRECTION } from '@namespace/payments-sw';
import { useGetCryptoRates } from '../useGetCryptoRates';

export const useCalculateCurrencyAmount = (
  fiatCurrencies = [],
  cryptoCurrencies = [],
  loadingCallback,
  exchangeDirection
) => {
  const [selectedFiat, setSelectedFiat] = useState(fiatCurrencies[0].currency);
  const [selectedCrypto, setSelectedCrypto] = useState(
    cryptoCurrencies[0].currencyCode
  );

  const { cryptoRates, isLoading } = useGetCryptoRates(selectedFiat);

  const { watch, setValue, clearErrors } = useFormContext();
  const fiatAmount = watch('fiatAmount');
  const cryptoAmount = watch('cryptoAmount');

  const calculateCryptoAmount = useCallback(
    (amount, rates, crypto) => {
      const calculatedCryptoAmount = amount ? amount * rates[crypto] : 0;
      setValue('cryptoAmount', calculatedCryptoAmount);
      clearErrors('cryptoAmount');
    },
    [clearErrors, setValue]
  );

  useEffect(() => {
    const isToCrypto = exchangeDirection === EXCHANGE_DIRECTION.FIAT_TO_CRYPTO;
    if (selectedFiat && isToCrypto && !isLoading) {
      calculateCryptoAmount(fiatAmount, cryptoRates, selectedCrypto);
    }
  }, [
    selectedFiat,
    fiatAmount,
    cryptoRates,
    isLoading,
    selectedCrypto,
    calculateCryptoAmount,
    exchangeDirection
  ]);

  useEffect(() => loadingCallback(isLoading), [isLoading, loadingCallback]);

  const calculateFiatAmount = useCallback(
    (amount, rates, crypto) => {
      const calculatedAmount = amount ? (amount / rates[crypto]).toFixed(2) : 0;
      setValue('fiatAmount', calculatedAmount);
      clearErrors('fiatAmount');
    },
    [clearErrors, setValue]
  );

  useEffect(() => {
    const isToFiat = exchangeDirection === EXCHANGE_DIRECTION.CRYPTO_TO_FIAT;
    if (selectedCrypto && isToFiat) {
      calculateFiatAmount(cryptoAmount, cryptoRates, selectedCrypto);
    }
  }, [
    calculateFiatAmount,
    cryptoAmount,
    cryptoRates,
    exchangeDirection,
    selectedCrypto
  ]);

  useEffect(() => {
    if (selectedFiat) {
      setValue('fiat', selectedFiat);
    }
  }, [selectedFiat, setValue]);

  useEffect(() => {
    if (selectedCrypto) {
      setValue('crypto', selectedCrypto);
    }
  }, [selectedCrypto, setValue]);

  return {
    selectedFiat,
    setSelectedFiat,
    selectedCrypto,
    setSelectedCrypto,
    isLoading
  };
};
