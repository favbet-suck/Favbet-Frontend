import { LOG_ACTIONS } from '@namespace/analytics';
import { getCmsTranslations, getFallbackTranslations } from '../../api';
import { getPlexTranslations } from '../../api/getPlexTranslations';
import { Translations } from '../../types/translations';
import { logTranslationFetchError } from '../logTranslationFetchError';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'translations'
);

export const getMinimalTranslations = (
  platform: string,
  lang: string
): Promise<Partial<Translations>> => {
  const getTranslationsFromApi = () =>
    isUsePlex
      ? getPlexTranslations({ platform, lang })
      : getCmsTranslations(lang);

  return getTranslationsFromApi()
    .catch((error: Error) => {
      logTranslationFetchError(LOG_ACTIONS.TRANSLATIONS)(error);

      return getFallbackTranslations();
    })
    .catch((error: Error) => {
      logTranslationFetchError(LOG_ACTIONS.TRANSLATION_FALLBACKS)(error);

      throw error;
    });
};
