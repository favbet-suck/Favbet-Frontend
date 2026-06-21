import { isEmpty } from 'lodash-es';
import { BONUS_FIAT_CURRENCIES } from '../../constants';

type FiatCurrencyType = {
  currency: string;
  decimal: number;
  name: string;
};

export const isFiatCurrency = (
  currency: string,
  fiatCurrencies: FiatCurrencyType[]
) =>
  !isEmpty(fiatCurrencies)
    ? fiatCurrencies.some((item) => item.currency === currency)
    : BONUS_FIAT_CURRENCIES.includes(currency);
