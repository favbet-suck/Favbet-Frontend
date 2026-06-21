import { isString } from 'lodash-es';
import { Replacers } from '../../types/replacers';
import { Translations } from '../../types/translations';
import { replacePlaceholders } from '../replacePlaceholders';

export const translate =
  (translations: Partial<Translations>, showKeysForContentManager?: string) =>
  (
    tKey: string,
    value?: Replacers | string | null,
    defaultTranslation?: string
  ) => {
    const nextKey = String(tKey).toLowerCase();
    const isArrayValue = Array.isArray(value);

    if (showKeysForContentManager) {
      const keysCustomValue = isArrayValue
        ? value.map((_, id) => ` {${id}}`)
        : '';
      return nextKey + keysCustomValue;
    }

    let replacers;
    let backupTranslation = defaultTranslation;

    if (isArrayValue) {
      replacers = value;
    } else if (isString(value)) {
      backupTranslation = value;
    }

    const translation = translations[nextKey as keyof Translations];

    if (!translation) {
      return backupTranslation || tKey;
    }

    return replacePlaceholders(translation, replacers);
  };
