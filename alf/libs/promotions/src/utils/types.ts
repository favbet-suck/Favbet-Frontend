export type ImagePerLanguage = {
  language: string;
  imageLink?: string;
  imageLinkDark?: string;
};

export type ImagePerLanguagePlex = {
  imageLink?: string;
  imageLinkDark?: string;
};

export type PlatformImages = {
  imageLink?: string;
  imageLinkDark?: string;
  imagesPerLanguage: ImagePerLanguage[];
};

export type Platform = 'tablet' | 'desktop' | 'mobile';

export type SettingsPerCurrency = {
  _id?: string;
  currency: string;
  descriptionSnippetId?: string;
  descriptionTranslationKey?: string;
  tournamentPrize?: string;
  desktop?: PlatformImages;
  tablet?: PlatformImages;
  mobile?: PlatformImages;
};
