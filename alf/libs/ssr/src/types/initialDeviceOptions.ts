export type FormFactorType = 'mobile' | 'tablet' | 'desktop';

export type InitialDeviceOptions = {
  deviceFormFactor: FormFactorType;
  isMobileDevice: boolean;
  isTabletDevice: boolean;
  isDesktopDevice: boolean;
  pageType: FormFactorType;
  realPageType: FormFactorType;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isIOS: boolean;
  isIE: boolean;
  isLandscape: boolean;
  isPortrait: boolean;
};
