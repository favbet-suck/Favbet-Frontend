import { useCallback } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { cryptoFormatterUtil } from '../../utils/cryptoFormatterUtil';

type CryptoFormatter = (
  amount: number | string,
  config?: { fillZeros?: boolean }
) => string | number;

type UseCryptoAmountFormatter = {
  cryptoFormatter: CryptoFormatter;
};

export const useCryptoAmountFormatter = (): UseCryptoAmountFormatter => {
  const { cryptoAmountFactor = 8 } = useOtherSettings();

  const cryptoFormatter: CryptoFormatter = useCallback(
    (amount, config = {}) =>
      cryptoFormatterUtil(amount, {
        cryptoAmountFactor,
        ...config
      }),
    [cryptoAmountFactor]
  );

  return {
    cryptoFormatter
  };
};
