import { useMemo } from 'react';
import { Amount } from '@namespace/common';
import { useFiatExchange } from '@namespace/user';
import { useBettingCurrency } from '@namespace/user/src/store';
import { calculateToCryptoByRate } from '../../utils/converters';

export const BetAmount = ({
  cryptoSum,
  cryptoCurrency,
  'data-role': dataRole,
  config,
  cryptoRate,
  cardSumWin,
  cardResult
}) => {
  const bettingCurrency = useBettingCurrency();
  const { convertToFiat } = useFiatExchange();

  const convertedAmount = convertToFiat(cryptoSum, cryptoCurrency);

  const cryptoSumWin = useMemo(() => {
    if (!cardSumWin || !cryptoRate) {
      return null;
    }
    // we need to convert cardSumWin to crypto currency at first and then return back to fiat to display it in the correct currency
    return convertToFiat(
      calculateToCryptoByRate(cardSumWin, cryptoRate),
      cryptoCurrency
    );
  }, [cardSumWin, cryptoRate, cryptoCurrency]);

  const amount = useMemo(() => {
    const value = cardResult === 'lose' ? 0 : (cryptoSumWin ?? convertedAmount);

    return `${value} ${bettingCurrency}`;
  }, [bettingCurrency, cardResult, convertedAmount, cryptoSumWin]);

  return <Amount amount={amount} data-role={dataRole} {...config} />;
};
