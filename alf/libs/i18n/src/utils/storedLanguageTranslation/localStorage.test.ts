import {
  getLocalStorageValue,
  removeLocalStorageItem,
  setLocalStorageValue
} from '@namespace/helpers';
import {
  getStoredTranslations,
  setStoredTranslations
} from './storedLanguageTranslation';

describe('i18n/storedLanguageTranslation', () => {
  it('should set value in the localStorage', () => {
    setLocalStorageValue('some key', 'value');
    // eslint-disable-next-line
    expect(localStorage.__STORE__['some key']).toBe('value');
  });

  it('should get value from the localStorage', () => {
    localStorage.setItem('some key', 'value');
    expect(getLocalStorageValue('some key')).toBe('value');
  });

  it('should get value from the localStorage', () => {
    localStorage.setItem('some key', 'value');
    removeLocalStorageItem('some key');
    // eslint-disable-next-line
    expect(localStorage.__STORE__['some key']).toBeFalsy();
  });

  it('should set translations to localStorage', () => {
    const lang = 'en';
    const translations = { key: 'value' };
    setStoredTranslations(lang, translations);
    // eslint-disable-next-line
    expect(localStorage.__STORE__[`TRANSLATION_${lang}`]).toBe(JSON.stringify(translations));
  });

  it('should get translations from localStorage', () => {
    const lang = 'en';
    const translations = { key: 'value' };
    setStoredTranslations(lang, translations);
    expect(getStoredTranslations(lang)).toEqual(translations);
  });
});
