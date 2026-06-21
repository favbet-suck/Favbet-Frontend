import { getBrowserLanguage } from './index';

describe('getBrowserLanguage', () => {
  const language = 'ro';
  let languageSpy: jest.SpyInstance;

  beforeEach(() => {
    languageSpy = jest
      .spyOn(window.navigator, 'language', 'get')
      .mockReturnValue(language);
  });

  afterEach(() => {
    languageSpy.mockRestore();
  });

  it('should return correct language', () => {
    const result = getBrowserLanguage();
    expect(result).toEqual(language);
  });
});
