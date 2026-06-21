import { isEmpty } from 'lodash-es';
import { Language } from '../../../types/types';
import { getItemFromCache } from '../../../utils/cache';

interface GetActualTranslationsParams {
  lang: Language;
}

export const getActualTranslations = async ({
  lang
}: GetActualTranslationsParams): Promise<string | null> => {
  let actualTranslations = global.ACTUAL_TRANSLATIONS[lang];

  if (!actualTranslations) {
    const translations = await getItemFromCache<string>(
      `/translations/${lang}`
    );

    if (!isEmpty(translations)) {
      global.ACTUAL_TRANSLATIONS[lang] = translations;
    }
    actualTranslations = translations;
  }

  return actualTranslations;
};
