import { getCmsTranslationsOnly } from '../getCmsTranslationsOnly';
import { getTranslationsWithFallback } from '../getTranslationsWithFallback';

export const getTranslations = (
  lang: string,
  isLoadFallback: boolean,
  platform: string
) =>
  isLoadFallback
    ? getTranslationsWithFallback(lang)
    : getCmsTranslationsOnly(platform, lang);
