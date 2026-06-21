import { defaultTo, round, toNumber } from 'lodash-es';
import { abbreviateAmount } from '../abbreviateAmount';

export const makeFormatters = (convertToFiat, currencySymbol) => ({
  formatFiat: (amount, currency) =>
    `${currencySymbol}${abbreviateAmount(convertToFiat(amount, currency))}`,

  formatMultiplier: (multiplier, amount, prevBet) => {
    const m =
      defaultTo(toNumber(multiplier), 0) ||
      (toNumber(prevBet) > 0 ? toNumber(amount) / toNumber(prevBet) : 0) ||
      1;
    return `${round(m, 2).toFixed(2)}X`;
  }
});
