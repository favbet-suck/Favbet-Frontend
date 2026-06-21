import getPromoItemByCurrency from '../getPromoItemByCurrency';
import {
  ImagePerLanguage,
  ImagePerLanguagePlex,
  Platform,
  SettingsPerCurrency
} from '../types';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

const getPromoImage = (
  settingsPerCurrency: SettingsPerCurrency[],
  imagesPerLanguage: ImagePerLanguage[] | ImagePerLanguagePlex | undefined,
  language: string,
  platform: Platform,
  currentCurrency: string,
  getImg: (imageLink?: string, imageLinkDark?: string) => string
): string | undefined => {
  const promoImagePerCurrency = getPromoItemByCurrency(
    settingsPerCurrency,
    currentCurrency,
    language,
    platform,
    getImg,
    'images'
  );

  if (promoImagePerCurrency) {
    return promoImagePerCurrency;
  }

  let imagePerLanguage;

  if (isUsePlex) {
    imagePerLanguage = imagesPerLanguage as ImagePerLanguagePlex | undefined;
  } else if (Array.isArray(imagesPerLanguage)) {
    imagePerLanguage = imagesPerLanguage.find(
      ({ language: imgLang }) => imgLang === language
    );
  }

  if (!imagePerLanguage) {
    return undefined;
  }

  const { imageLink, imageLinkDark } = imagePerLanguage;
  return getImg(imageLink, imageLinkDark) || imageLink;
};

export default getPromoImage;
