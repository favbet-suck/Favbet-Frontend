export type FormFactor = 'mobile' | 'tablet' | 'desktop';

export interface Device {
  deviceFormFactor: FormFactor;
  pageType: FormFactor;
  realPageType: FormFactor;
  isMobileDevice: boolean;
  isTabletDevice: boolean;
  isDesktopDevice: boolean;
  isLandscape: boolean;
  isPortrait: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isPWA: boolean;
  isIE: boolean;
}

export interface Orientation {
  isLandscape: boolean;
  isPortrait: boolean;
}
