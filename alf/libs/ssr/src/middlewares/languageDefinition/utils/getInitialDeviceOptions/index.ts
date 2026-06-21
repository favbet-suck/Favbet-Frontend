import UAParser from 'ua-parser-js';
import { FORM_FACTORS_MAP } from '@namespace/device';
import { InitialDeviceOptions } from '../../../../types/initialDeviceOptions';

export const getInitialDeviceOptions = (
  userAgent: string | undefined
): InitialDeviceOptions => {
  const parser = new UAParser(userAgent);
  const device = parser.getDevice();
  const os = parser.getOS();
  const browser = parser.getBrowser();

  const isMobileDevice = device.type === FORM_FACTORS_MAP.MOBILE;
  const isTabletDevice = device.type === FORM_FACTORS_MAP.TABLET;
  const isDesktopDevice = !device.type || (!isMobileDevice && !isTabletDevice);

  let deviceFormFactor = FORM_FACTORS_MAP.DESKTOP;

  if (isMobileDevice || isTabletDevice) {
    deviceFormFactor = FORM_FACTORS_MAP.MOBILE;
  }

  return {
    deviceFormFactor,
    isMobileDevice,
    isTabletDevice,
    isDesktopDevice,
    pageType: deviceFormFactor,
    realPageType: deviceFormFactor,
    isMobile: isMobileDevice,
    isTablet: isTabletDevice,
    isDesktop: isDesktopDevice,
    isIOS: os.name === 'iOS',
    isIE: browser.name === 'IE' || browser.name === 'IEMobile',
    isLandscape: false,
    isPortrait: true
  };
};
