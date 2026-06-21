import { cryptoFormatterUtil } from '@namespace/common';
import { BONUS_FIAT_CURRENCIES } from '../../constants';

const getRoundedValue = (rawAmount: number, currency: string) => {
  if (BONUS_FIAT_CURRENCIES.includes(currency)) {
    return Number(rawAmount.toFixed(2));
  }

  // Use cryptoFormatterUtil for crypto currencies
  const formatted = cryptoFormatterUtil(rawAmount);
  return Number.parseFloat(String(formatted));
};

export const convertCurrencyByRates = (
  amount: number,
  currency: string,
  rates: Record<string, number>,
  { disableRounding = false }: { disableRounding?: boolean } = {}
) => {
  const rate = rates && currency && Number(rates[currency]);

  if (!rate || !amount) {
    return 0;
  }

  const raw = amount * rate;
  const rounded = disableRounding ? raw : getRoundedValue(raw, currency);

  return rounded;
};
