import {
  FORM_FACTORS_MAP,
  MOBILE_DEVICES,
  TABLET_DEVICES
} from '../../constants';
import { FormFactor } from '../../types';

type DetectFormFactor = {
  deviceFormFactor: FormFactor;
  isMobileDevice: boolean;
  isTabletDevice: boolean;
  isDesktopDevice: boolean;
};

export const detectFormFactor = (): DetectFormFactor => {
  const { userAgent } = window.navigator;

  const isMobileDevice = MOBILE_DEVICES.test(userAgent);
  const isTabletDevice = TABLET_DEVICES.test(userAgent);
  const isDesktopDevice = !(isMobileDevice || isTabletDevice);

  let deviceFormFactor = FORM_FACTORS_MAP.DESKTOP;

  if (isMobileDevice) {
    deviceFormFactor = FORM_FACTORS_MAP.MOBILE;
  } else if (isTabletDevice) {
    deviceFormFactor = FORM_FACTORS_MAP.TABLET;
  }

  return {
    deviceFormFactor,
    isMobileDevice,
    isTabletDevice,
    isDesktopDevice
  };
};
