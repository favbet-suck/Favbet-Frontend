import { Translations } from '../../types/translations';
import { getInitialTranslationsWithFallback } from '../getInitialTranslationsWithFallback';
import { getMinimalTranslations } from '../getMinimalTranslations';

type GetInitialTranslationsResult = Promise<Partial<Translations>>;

export const getInitialTranslations = (
  lang: string,
  isLoadFallback: boolean,
  platform: string
): GetInitialTranslationsResult =>
  isLoadFallback
    ? getInitialTranslationsWithFallback({ platform, lang })
    : getMinimalTranslations(platform, lang);
