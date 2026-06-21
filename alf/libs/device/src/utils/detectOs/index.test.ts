import { detectOS } from './index';

const IOSUserAgentString =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 13_2_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.3 Mobile/15E148 Safari/604.1';

describe('@device/utils/detectOrientation', () => {
  it('should return false because current OS is not IOS', () => {
    const result = detectOS();

    expect(result).toEqual({ isIOS: false, isAndroid: false });
  });

  it('should return true because current OS is IOS', () => {
    const originalWindow = { ...window } as Window & typeof globalThis;

    const windowSpy = jest.spyOn(global, 'window', 'get');

    Object.defineProperty(originalWindow.navigator, 'userAgent', {
      value: IOSUserAgentString,
      configurable: true
    });

    windowSpy.mockImplementation(() => originalWindow);

    const result = detectOS();

    expect(result).toEqual({ isIOS: true, isAndroid: false });
  });
});
