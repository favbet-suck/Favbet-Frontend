import { useGetInHouseJackpotSettings } from '@namespace/cms';
import { useGetJackpotCurrency } from '../../../../jackpotsStore';

export const useGetIsJackpotCentsHidden = () => {
  const jackpotCurrency = useGetJackpotCurrency();
  const {
    currenciesWithHiddenCents
  }: { currenciesWithHiddenCents?: string[] } = useGetInHouseJackpotSettings();

  return currenciesWithHiddenCents?.includes(jackpotCurrency);
};
