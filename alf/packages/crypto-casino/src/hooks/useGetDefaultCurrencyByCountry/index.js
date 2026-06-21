import { useOtherSettings } from '@namespace/cms';
import { COOKIES_KEYS, getCookie } from '@namespace/helpers';

export const useGetDefaultCurrencyByCountry = () => {
  const countryId = getCookie(COOKIES_KEYS.COUNTRY_ID, '');
  const { initialCurrencyByCountry = {} } = useOtherSettings();
  const currencyConfig = initialCurrencyByCountry[countryId];

  if (!currencyConfig || Object.keys(currencyConfig).length === 0) {
    return {};
  }

  const { walletCurrency = '', bettingCurrency = '' } = currencyConfig;

  return {
    optionalWalletCurrency: walletCurrency,
    optionalBettingCurrency: bettingCurrency
  };
};
