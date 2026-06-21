import { FORM_FACTORS_MAP } from '../../constants';
import { FormFactor } from '../../types';

type UpdatePage = {
  pageType: FormFactor;
  realPageType: FormFactor;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
};

export const updatePageType = (screenType: FormFactor): UpdatePage => {
  const defaultPageType = screenType;
  const pageType =
    defaultPageType === FORM_FACTORS_MAP.TABLET
      ? FORM_FACTORS_MAP.MOBILE
      : defaultPageType;
  const isMobile = defaultPageType === FORM_FACTORS_MAP.MOBILE;
  const isTablet = defaultPageType === FORM_FACTORS_MAP.TABLET;
  const isDesktop = defaultPageType === FORM_FACTORS_MAP.DESKTOP;

  return {
    pageType,
    // used for cases where we need to get some content,
    // like in CMS on tablet, with mobile page config,
    // we need to get tablet images in promotions or banner
    realPageType: defaultPageType,
    isMobile,
    isTablet,
    isDesktop
  };
};
