import { SettingsPerCurrency } from '../types';
import getPromoItemByCurrency from './index';

describe('getPromoItemByCurrency', () => {
  const currentCurrency = 'USD';
  const language = 'en';
  const platform = 'desktop';
  const item = 'images';

  it('should return image for currency', () => {
    const getImg = jest.fn((imageLink) => imageLink);
    const settingsPerCurrency: SettingsPerCurrency[] = [
      {
        currency: 'USD',
        descriptionSnippetId: '23524',
        desktop: {
          imagesPerLanguage: [],
          imageLink: 'image',
          imageLinkDark: 'imageDark'
        }
      }
    ];

    expect(
      getPromoItemByCurrency(
        settingsPerCurrency,
        currentCurrency,
        language,
        platform,
        getImg,
        item
      )
    ).toBe('image');
  });

  it('should return dark image for currency', () => {
    const getImg = jest.fn(() => 'imageDark');
    const settingsPerCurrency: SettingsPerCurrency[] = [
      {
        currency: 'USD',
        descriptionSnippetId: '23524',
        desktop: {
          imagesPerLanguage: [],
          imageLink: 'image',
          imageLinkDark: 'imageDark'
        }
      }
    ];

    expect(
      getPromoItemByCurrency(
        settingsPerCurrency,
        currentCurrency,
        language,
        platform,
        getImg,
        item
      )
    ).toBe('imageDark');
  });

  it('should return image for language', () => {
    const getImg = jest.fn((imageLink) => imageLink);
    const settingsPerCurrency: SettingsPerCurrency[] = [
      {
        currency: 'USD',
        descriptionSnippetId: '23524',
        desktop: {
          imagesPerLanguage: [
            { language: 'en', imageLink: 'image', imageLinkDark: 'imageDark' }
          ],
          imageLink: 'defaultImage'
        }
      }
    ];

    expect(
      getPromoItemByCurrency(
        settingsPerCurrency,
        currentCurrency,
        language,
        platform,
        getImg,
        item
      )
    ).toBe('image');
  });

  it('should return dark image for language', () => {
    const getImg = jest.fn(() => 'imageDark');
    const settingsPerCurrency: SettingsPerCurrency[] = [
      {
        currency: 'USD',
        descriptionSnippetId: '23524',
        desktop: {
          imagesPerLanguage: [
            { language: 'en', imageLink: 'image', imageLinkDark: 'imageDark' }
          ],
          imageLink: 'defaultImage'
        }
      }
    ];

    expect(
      getPromoItemByCurrency(
        settingsPerCurrency,
        currentCurrency,
        language,
        platform,
        getImg,
        item
      )
    ).toBe('imageDark');
  });

  it('should return imageLink for tablet platform if language is not in imagesPerLanguage', () => {
    const getImg = jest.fn();
    const settingsPerCurrency: SettingsPerCurrency[] = [
      {
        currency: 'USD',
        descriptionSnippetId: '23524',
        tablet: {
          imagesPerLanguage: [
            { language: 'en', imageLink: 'image', imageLinkDark: 'imageDark' }
          ],
          imageLink: 'imageTablet'
        }
      }
    ];

    expect(
      getPromoItemByCurrency(
        settingsPerCurrency,
        currentCurrency,
        'uk',
        'tablet',
        getImg,
        'images'
      )
    ).toBe('imageTablet');
  });

  it('should return imageLink for tablet platform if language in imagesPerLanguage', () => {
    const getImg = jest.fn();
    const settingsPerCurrency: SettingsPerCurrency[] = [
      {
        currency: 'USD',
        descriptionSnippetId: '23524',
        tablet: {
          imagesPerLanguage: [
            {
              language: 'en',
              imageLink: 'imageForEnLanguage',
              imageLinkDark: 'imageDark'
            }
          ],
          imageLink: 'imageTablet'
        }
      }
    ];

    expect(
      getPromoItemByCurrency(
        settingsPerCurrency,
        currentCurrency,
        language,
        'tablet',
        getImg,
        'images'
      )
    ).toBe('imageForEnLanguage');
  });

  it('run without config', () => {
    expect(
      getPromoItemByCurrency(
        [],
        currentCurrency,
        language,
        platform,
        jest.fn(),
        item
      )
    ).toBeUndefined();
  });
});
