type SlideImagePerCurrency = {
  currency: string;
  imagePath: string;
  imagePathDark: string;
};

type SlideImage = {
  lang: string;
  imagePath: string;
  imagePathDark: string;
  imagesPerCurrency: SlideImagePerCurrency[];
};

type TabletSlide = {
  defaultImageLink: string;
  defaultImageLinkDark?: string;
  images: SlideImage[];
};

export type BannerSlide = {
  id: string;
  name: string;
  source: string;
  defaultImageLink: string;
  defaultImageLinkDark?: string;
  images: SlideImage[];
  tablet: TabletSlide;
  action: string;
  url: string;
  userSegments?: string[];
  from?: string | null;
  to?: string | null;
};

export type UseFilteredBannerSlidesProps = {
  slides?: BannerSlide[];
  showOnlyFirstSlide?: boolean;
};
