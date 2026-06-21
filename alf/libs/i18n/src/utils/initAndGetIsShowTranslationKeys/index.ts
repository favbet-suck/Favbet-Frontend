import { checkAndSaveTranslationKeysVisible } from '../checkAndSaveTranslationKeysVisible';
import { getStoredTranslationsKeysVisible } from '../storedLanguageTranslation';

export const initAndGetIsShowTranslationKeys = () => {
  checkAndSaveTranslationKeysVisible();

  return getStoredTranslationsKeysVisible();
};
