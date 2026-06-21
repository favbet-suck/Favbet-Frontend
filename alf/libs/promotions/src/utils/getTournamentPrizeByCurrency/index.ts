import { CurrencyCodesType } from '@namespace/helpers';
import { SettingsPerCurrency } from '../types';

type TournamentPrize = {
  tournamentPrize: string;
  tournamentCurrency: CurrencyCodesType;
  descriptionTranslationKey?: string;
};

export const getTournamentPrizeByCurrency = (
  settingsPerCurrency: SettingsPerCurrency[] | undefined,
  currentCurrency: string
): TournamentPrize => {
  if (!settingsPerCurrency || settingsPerCurrency.length === 0) {
    return {
      tournamentPrize: '',
      tournamentCurrency: currentCurrency as CurrencyCodesType
    };
  }

  const currentCurrencyConfig = settingsPerCurrency.find(
    ({ currency }) => currency === currentCurrency
  );

  return {
    tournamentPrize:
      currentCurrencyConfig?.tournamentPrize ||
      settingsPerCurrency[0].tournamentPrize ||
      '',
    tournamentCurrency:
      currentCurrencyConfig?.currency || settingsPerCurrency[0].currency || '',
    descriptionTranslationKey:
      currentCurrencyConfig?.descriptionTranslationKey || '' // if there is no key in current currency settings use tournament default translation key instead
  } as TournamentPrize;
};
