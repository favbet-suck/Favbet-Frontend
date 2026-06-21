import { detectFormFactor } from './index';

const mockResultDesktop = {
  deviceFormFactor: 'desktop',
  isMobileDevice: false,
  isTabletDevice: false,
  isDesktopDevice: true
};

const mockResultTablet = {
  deviceFormFactor: 'tablet',
  isMobileDevice: false,
  isTabletDevice: true,
  isDesktopDevice: false
};

const mockResultMobile = {
  deviceFormFactor: 'mobile',
  isMobileDevice: true,
  isTabletDevice: false,
  isDesktopDevice: false
};

const tabletUserAgentString =
  'Mozilla/5.0 (iPad; CPU OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1';

const mobileUserAgentString =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 13_2_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.3 Mobile/15E148 Safari/604.1';

const prepareUserAgent = (uaStr: string) => {
  const originalWindow = { ...window } as Window & typeof globalThis;
  const windowSpy = jest.spyOn(global, 'window', 'get');

  Object.defineProperty(originalWindow.navigator, 'userAgent', {
    value: uaStr,
    configurable: true
  });

  windowSpy.mockImplementation(() => originalWindow);
};

describe('@device/utils/detectFormFactor', () => {
  it('should return deviceFormFactor - desktop', () => {
    const result = detectFormFactor();

    expect(result).toEqual(mockResultDesktop);
  });

  describe('should consistently return deviceFormFactor - tablet', () => {
    beforeAll(() => {
      prepareUserAgent(tabletUserAgentString);
    });

    test.each(Array(5).fill(0))('%#', () => {
      const result = detectFormFactor();
      expect(result).toEqual(mockResultTablet);
    });
  });

  describe('should consistently return deviceFormFactor - mobile', () => {
    beforeAll(() => {
      prepareUserAgent(mobileUserAgentString);
    });

    test.each(Array(5).fill(0))('%#', () => {
      const result = detectFormFactor();
      expect(result).toEqual(mockResultMobile);
    });
  });
});
