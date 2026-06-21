import type { PartnerConfig } from '@namespace/helpers-store';
import type { Device } from '../../types';
import { detectDevice } from '../../utils/detectDevice';
import { detectOrientation } from '../../utils/detectOrientation';
import { getScreenType } from '../../utils/getScreenType';
import { init } from './index';

jest.mock('../../utils/detectDevice');
jest.mock('../../utils/detectOrientation');
jest.mock('../../utils/getScreenType');

const state: Device = {} as Device;
const ssrData: Device = {
  deviceFormFactor: 'desktop',
  pageType: 'desktop',
  realPageType: 'desktop',
  isMobileDevice: false,
  isTabletDevice: false,
  isDesktopDevice: true,
  isLandscape: true,
  isPortrait: false,
  isIOS: false,
  isAndroid: false,
  isMobile: false,
  isTablet: false,
  isDesktop: true,
  isPWA: false,
  isIE: false
};
const partnerConfig: PartnerConfig = {};

const mockDevice: Device = {
  deviceFormFactor: 'desktop',
  pageType: 'desktop',
  realPageType: 'desktop',
  isMobileDevice: false,
  isTabletDevice: false,
  isDesktopDevice: true,
  isLandscape: false,
  isPortrait: true,
  isIOS: false,
  isAndroid: false,
  isMobile: false,
  isTablet: false,
  isDesktop: true,
  isPWA: false,
  isIE: false
};

describe('@device/utils/init', () => {
  it('should initialize from current device if ssr data not provided', () => {
    (getScreenType as jest.Mock).mockReturnValueOnce('desktop');
    (detectDevice as jest.Mock).mockReturnValueOnce(mockDevice);

    const result = init(partnerConfig)(state);

    expect(result).toEqual(mockDevice);
  });

  it('should initialize from ssr data when provided', () => {
    (detectOrientation as jest.Mock).mockReturnValueOnce({
      isLandscape: false,
      isPortrait: true
    });

    const result = init(partnerConfig, ssrData)(state);

    expect(result).toEqual(mockDevice);
  });
});
