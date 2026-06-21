import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useMatchPath } from '@namespace/router';
import { useNativeAppBannerMetaTag } from './index';

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));
jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));
jest.mock('@namespace/router', () => ({
  useMatchPath: jest.fn()
}));

describe('useNativeAppBannerMetaTag', () => {
  const setup = () => renderHook(() => useNativeAppBannerMetaTag());

  it('returns meta tag when isIOS is true, appIdCode exists, and path matches', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({ isIOS: true });
    (useOtherSettings as jest.Mock).mockReturnValue({
      appIdCode: '432423',
      nativeAppBannerPages: ['/promotions']
    });
    (useMatchPath as jest.Mock).mockReturnValue({ path: '/promotions' });

    const { result } = setup();

    expect(result.current).toEqual({
      name: 'apple-itunes-app',
      content: 'app-id=432423'
    });
  });

  it('returns null if not iOS', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({ isIOS: false });
    (useOtherSettings as jest.Mock).mockReturnValue({
      appIdCode: '432423',
      nativeAppBannerPages: ['/promotions']
    });
    (useMatchPath as jest.Mock).mockReturnValue({ path: '/promotions' });

    const { result } = setup();

    expect(result.current).toBeNull();
  });

  it('returns null if no appIdCode', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({ isIOS: true });
    (useOtherSettings as jest.Mock).mockReturnValue({
      appIdCode: null,
      nativeAppBannerPages: ['/promotions']
    });
    (useMatchPath as jest.Mock).mockReturnValue({ path: '/promotions' });

    const { result } = setup();

    expect(result.current).toBeNull();
  });

  it('returns null if no path match', () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({ isIOS: true });
    (useOtherSettings as jest.Mock).mockReturnValue({
      appIdCode: '432423',
      nativeAppBannerPages: ['/promotions']
    });
    (useMatchPath as jest.Mock).mockReturnValue(null);

    const { result } = setup();

    expect(result.current).toBeNull();
  });
});
