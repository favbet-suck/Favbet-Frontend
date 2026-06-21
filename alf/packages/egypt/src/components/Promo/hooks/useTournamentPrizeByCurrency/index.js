import { useContext } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { getTournamentPrizeByCurrency } from '@namespace/promotions';
import {
  useActiveWalletFields,
  useBettingCurrency
} from '@namespace/user/src/store';

export const useTournamentPrizeByCurrency = (settingsPerCurrency) => {
  const [settings] = useContext(SiteSettingsContext);
  const bettingCurrency = useBettingCurrency();
  const { currency: userCurrency } = useActiveWalletFields(['currency']);
  const defaultCurrency = settings?.siteConfig?.defaultCurrency;
  const actualCurrency = bettingCurrency || userCurrency || defaultCurrency;

  return getTournamentPrizeByCurrency(settingsPerCurrency, actualCurrency);
};
