import { mapKeys } from 'lodash-es';
import { Translations } from '../../types/translations';

export const convertTranslationsToLowerCase = (
  translations: Partial<Translations>
) => mapKeys(translations, (_, key) => key.toLowerCase());
