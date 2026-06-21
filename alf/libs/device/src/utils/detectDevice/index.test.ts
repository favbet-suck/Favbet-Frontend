import { Device } from '../../types';
import { detectDevice } from './index';

const mockResult: Device = {
  deviceFormFactor: 'desktop',
  isMobileDevice: false,
  isTabletDevice: false,
  isDesktopDevice: true,
  isLandscape: true,
  isPortrait: false,
  isIOS: false,
  isAndroid: false,
  pageType: 'desktop',
  isMobile: false,
  isTablet: false,
  isDesktop: true,
  isIE: false,
  isPWA: false,
  realPageType: 'desktop'
};

describe('@device/utils/detectDevice', () => {
  it('should return list of socketInstance', () => {
    const result = detectDevice('desktop');

    expect(result).toEqual(mockResult);
  });
});
