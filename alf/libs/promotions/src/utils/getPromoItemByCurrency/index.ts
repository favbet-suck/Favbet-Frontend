import { Platform, PlatformImages, SettingsPerCurrency } from '../types';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

const getPromoItemByCurrency = (
  settingsPerCurrency: SettingsPerCurrency[],
  currentCurrency: string,
  language: string,
  platform: Platform,
  getImg: (imageLink?: string, imageLinkDark?: string) => string,
  item: string
): string | undefined => {
  const currentCurrencyConfig = settingsPerCurrency?.find(
    ({ currency }) => currency === currentCurrency
  );

  if (item === 'images') {
    const currencyConfigForPlatform = (
      isUsePlex ? currentCurrencyConfig : currentCurrencyConfig?.[platform]
    ) as PlatformImages;
    const { imageLink: currencyImage, imageLinkDark: currencyImageDark } =
      currencyConfigForPlatform || {};

    const imagePerLanguage = currencyConfigForPlatform?.imagesPerLanguage?.find(
      (image) => image.language === language
    );
    const { imageLink: languageImage, imageLinkDark: languageImageDark } =
      imagePerLanguage || {};
    const promoLanguageImage =
      getImg(languageImage, languageImageDark) || languageImage;
    const promoCurrencyImage =
      getImg(currencyImage, currencyImageDark) || currencyImage;

    return promoLanguageImage || promoCurrencyImage;
  }

  return currentCurrencyConfig
    ? (currentCurrencyConfig[item as keyof SettingsPerCurrency] as string)
    : undefined;
};

export default getPromoItemByCurrency;
