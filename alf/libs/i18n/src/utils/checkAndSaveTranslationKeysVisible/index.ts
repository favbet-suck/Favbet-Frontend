import {
  removeStoredTranslationsKeysVisible,
  setStoredTranslationsKeysVisible
} from '../storedLanguageTranslation';

export const checkAndSaveTranslationKeysVisible = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const keyFromContentManager = urlParams.get('translate');

  if (keyFromContentManager) {
    if (keyFromContentManager === 'disable') {
      setStoredTranslationsKeysVisible();
    }

    if (keyFromContentManager === 'enable') {
      removeStoredTranslationsKeysVisible();
    }
  }
};
