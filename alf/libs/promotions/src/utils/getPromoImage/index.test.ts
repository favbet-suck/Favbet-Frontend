import getPromoItemByCurrency from '../getPromoItemByCurrency';
import { ImagePerLanguage, SettingsPerCurrency } from '../types';
import getPromoImage from './index';

jest.mock('../getPromoItemByCurrency', () => {
  return {
    __esModule: true,
    default: jest.fn()
  };
});

describe('getPromoImage', () => {
  const language = 'en';
  const currentCurrency = 'USD';
  const platform = 'desktop';

  it('should return image for currency', () => {
    const settingsPerCurrency: SettingsPerCurrency[] = [
      {
        currency: 'USD',
        descriptionSnippetId: '23524',
        desktop: {
          imagesPerLanguage: []
        }
      }
    ];
    const imagesPerLanguage: ImagePerLanguage[] = [];
    const getImg = jest.fn();

    (getPromoItemByCurrency as jest.Mock).mockReturnValue('currencyImage');

    const result = getPromoImage(
      settingsPerCurrency,
      imagesPerLanguage,
      language,
      platform,
      currentCurrency,
      getImg
    );

    expect(result).toBe('currencyImage');
  });

  it('should return image for language', () => {
    const settingsPerCurrency: SettingsPerCurrency[] = [];
    const imagesPerLanguage: ImagePerLanguage[] = [
      { language: 'en', imageLink: 'image' }
    ];
    const getImg = jest.fn().mockReturnValue('image');

    (getPromoItemByCurrency as jest.Mock).mockReturnValue('');

    const result = getPromoImage(
      settingsPerCurrency,
      imagesPerLanguage,
      language,
      platform,
      currentCurrency,
      getImg
    );

    expect(result).toBe('image');
  });

  it('should return dark image for language', () => {
    const settingsPerCurrency: SettingsPerCurrency[] = [
      {
        currency: 'USD',
        descriptionSnippetId: 'sampleId',
        desktop: {
          imagesPerLanguage: []
        }
      }
    ];
    const imagesPerLanguage: ImagePerLanguage[] = [
      { language: 'en', imageLink: 'image', imageLinkDark: 'imageDark' }
    ];

    const getImg = jest.fn((imageLink?: string, imageLinkDark?: string) => {
      return imageLinkDark || imageLink || '';
    });

    (getPromoItemByCurrency as jest.Mock).mockReturnValue('');

    const result = getPromoImage(
      settingsPerCurrency,
      imagesPerLanguage,
      language,
      platform,
      currentCurrency,
      getImg
    );

    expect(result).toBe('imageDark');
  });
});
