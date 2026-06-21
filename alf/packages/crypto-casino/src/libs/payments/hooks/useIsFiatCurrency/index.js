import { isFiatCurrency } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';

export const useIsFiatCurrency = () => {
  const { crypto } = useOtherSettings();
  const { fiatCurrencies = [] } = crypto;

  return (currency) => isFiatCurrency(currency, fiatCurrencies);
};
