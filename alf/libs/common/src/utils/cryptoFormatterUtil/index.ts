import { formatAmount } from '../formatAmount';

type CryptoFormatter = (
  amount: number | string,
  config?: { cryptoAmountFactor: number; fillZeros?: boolean }
) => string | number;

export const cryptoFormatterUtil: CryptoFormatter = (
  amount,
  config = { cryptoAmountFactor: 8, fillZeros: true }
) => {
  const { cryptoAmountFactor, fillZeros } = config;
  const FACTOR = 10 ** cryptoAmountFactor;

  if (!Number(amount) && Number(amount) !== 0) {
    return amount;
  }

  let result: number = 0;
  if (Number(amount) !== 0) {
    const numericAmount =
      typeof amount === 'string' ? parseFloat(amount) : amount;
    result = Math.floor(Math.round(numericAmount * FACTOR)) / FACTOR;
  }

  const formattedResult = result.toFixed(cryptoAmountFactor);

  return fillZeros
    ? formattedResult
    : (formatAmount(formattedResult, {
        amountMaxFactor: cryptoAmountFactor
      }) ?? formattedResult);
};
