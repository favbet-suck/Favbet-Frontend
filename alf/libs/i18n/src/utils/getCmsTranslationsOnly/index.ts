import { LOG_ACTIONS } from '@namespace/analytics';
import { getCmsTranslations } from '../../api';
import { getPlexTranslations } from '../../api/getPlexTranslations';
import { logTranslationFetchError } from '../logTranslationFetchError';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'translations'
);

export const getCmsTranslationsOnly = (platform: string, lang: string) => {
  const getTranslationsFromApi = () =>
    isUsePlex
      ? getPlexTranslations({ platform, lang })
      : getCmsTranslations(lang);

  return getTranslationsFromApi().catch(
    logTranslationFetchError(LOG_ACTIONS.TRANSLATIONS)
  );
};
