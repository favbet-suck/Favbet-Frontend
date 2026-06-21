import {
  getLocalStorageValue,
  getSessionStorageValue,
  LOCAL_STORAGE_KEYS,
  removeLocalStorageItem,
  removeSessionStorageItem,
  SESSION_STORAGE_KEYS,
  setLocalStorageValue,
  setSessionStorageValue
} from '@namespace/helpers';

export const setStoredTranslations = (lang: string, translations: unknown) =>
  setLocalStorageValue(
    `${LOCAL_STORAGE_KEYS.TRANSLATION}_${lang}`,
    translations
  );

export const setStoredTranslationsKeysVisible = () => {
  try {
    setSessionStorageValue(SESSION_STORAGE_KEYS.TRANSLATION_KEYS_SHOW, 'true');
  } catch {
    console.error('Error show translation keys');
  }
};

export const getStoredTranslations = (lang: string) =>
  getLocalStorageValue(`${LOCAL_STORAGE_KEYS.TRANSLATION}_${lang}`);

export const getStoredTranslationsKeysVisible = () =>
  getSessionStorageValue<string>(SESSION_STORAGE_KEYS.TRANSLATION_KEYS_SHOW);

export const removeStoredTranslationsKeysVisible = () =>
  removeSessionStorageItem(SESSION_STORAGE_KEYS.TRANSLATION_KEYS_SHOW);

export const removeStoredTranslation = (lang: string) =>
  removeLocalStorageItem(`${LOCAL_STORAGE_KEYS.TRANSLATION}_${lang}`);
