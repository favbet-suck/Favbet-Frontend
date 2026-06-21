import { map, mergeAll, pipe, prop } from 'ramda';
import { LOG_ACTIONS } from '@namespace/analytics';
import { getCmsTranslations, getFallbackTranslations } from '../../api';
import { getPlexTranslations } from '../../api/getPlexTranslations';
import { Translations } from '../../types/translations';
import { logTranslationFetchError } from '../logTranslationFetchError';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'translations'
);

export const getInitialTranslationsWithFallback = async ({
  platform,
  lang
}: {
  platform: string;
  lang: string;
}): Promise<Translations> => {
  const getTranslationsFromApi = () =>
    isUsePlex
      ? getPlexTranslations({ platform, lang })
      : getCmsTranslations(lang);

  const translationsPromise = getTranslationsFromApi().catch(
    logTranslationFetchError(LOG_ACTIONS.TRANSLATIONS)
  );

  const fallbackPromise = getFallbackTranslations().catch(
    logTranslationFetchError(LOG_ACTIONS.TRANSLATION_FALLBACKS)
  );

  const result = (
    await Promise.allSettled([fallbackPromise, translationsPromise])
  ).filter(
    (promiseResult): promiseResult is PromiseFulfilledResult<Translations> =>
      promiseResult.status === 'fulfilled'
  );

  if (result.length === 0) {
    throw new Error();
  }

  return pipe(
    map<PromiseFulfilledResult<Translations>, Translations>(prop('value')),
    mergeAll<Translations>
  )(result);
};
