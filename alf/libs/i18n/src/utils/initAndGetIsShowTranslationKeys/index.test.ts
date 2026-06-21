import { checkAndSaveTranslationKeysVisible } from '../checkAndSaveTranslationKeysVisible';
import { getStoredTranslationsKeysVisible } from '../storedLanguageTranslation';
import { initAndGetIsShowTranslationKeys } from './index';

jest.mock('../checkAndSaveTranslationKeysVisible');
jest.mock('../storedLanguageTranslation');

describe('initAndGetIsShowTranslationKeys', () => {
  it('should call checkAndSaveTranslationKeysVisible', () => {
    (
      getStoredTranslationsKeysVisible as jest.MockedFunction<
        typeof getStoredTranslationsKeysVisible
      >
    ).mockReturnValue('true');

    initAndGetIsShowTranslationKeys();

    expect(checkAndSaveTranslationKeysVisible).toHaveBeenCalled();
  });

  it('should return the value from getStoredTranslationsKeysVisible', () => {
    const mockReturnValue = 'true';
    (
      getStoredTranslationsKeysVisible as jest.MockedFunction<
        typeof getStoredTranslationsKeysVisible
      >
    ).mockReturnValue(mockReturnValue);

    const result = initAndGetIsShowTranslationKeys();

    expect(result).toBe(mockReturnValue);
  });
});
