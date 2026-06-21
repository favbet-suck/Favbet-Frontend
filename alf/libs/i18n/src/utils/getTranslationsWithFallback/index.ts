import { filter, map, mergeAll, pipe, prop, propEq } from 'ramda';
import { LOG_ACTIONS } from '@namespace/analytics';
import { getCmsTranslations, getFallbackTranslations } from '../../api';
import { Translations } from '../../types/translations';
import { logTranslationFetchError } from '../logTranslationFetchError';

export const getTranslationsWithFallback = async (lang: string) => {
  const translationsPromise = getCmsTranslations(lang).catch(
    logTranslationFetchError(LOG_ACTIONS.TRANSLATIONS)
  );

  const fallbackPromise = getFallbackTranslations().catch(
    logTranslationFetchError(LOG_ACTIONS.TRANSLATION_FALLBACKS)
  );

  const [translations, fallbacks] = await Promise.allSettled([
    translationsPromise,
    fallbackPromise
  ]);

  if (translations.status === 'rejected') {
    throw new Error();
  }

  return pipe(
    filter(propEq('fulfilled', 'status')),
    map<PromiseFulfilledResult<Translations>, Translations>(prop('value')),
    mergeAll<Translations>
  )([fallbacks, translations]);
};
