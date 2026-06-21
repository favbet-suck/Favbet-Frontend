import { renderHook } from '@testing-library/react';
import { COOKIES_KEYS, getCookie } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { bulletSubscribe, bulletUnsubscribe } from '@namespace/socket';
import { useIsLoggedIn, useUserInfoLoaded } from '@namespace/user/src/store';
import { useWidgetStore } from '@namespace/widget';
import { useSSID } from './index';

jest.mock('@namespace/helpers', () => ({
  COOKIES_KEYS: { PHPSESSID: 'PHPSESSID' },
  getCookie: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    BETSLIP_LS_STORE: 'BETSLIP_LS_STORE'
  }
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/socket', () => ({
  bulletSubscribe: jest.fn(),
  bulletUnsubscribe: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => ({
  useIsLoggedIn: jest.fn(),
  useUserInfoLoaded: jest.fn()
}));

jest.mock('@namespace/widget', () => {
  const actual = jest.requireActual('@namespace/widget');

  let isWidget = false;

  return {
    ...actual,
    setWidgetMode: (v: boolean) => {
      isWidget = v;
    },
    get IS_WIDGET() {
      return isWidget;
    }
  };
});

const getCookieMock = getCookie as unknown as jest.Mock;
const useI18nMock = useI18n as unknown as jest.Mock;
const bulletSubscribeMock = bulletSubscribe as unknown as jest.Mock;
const bulletUnsubscribeMock = bulletUnsubscribe as unknown as jest.Mock;
const useIsLoggedInMock = useIsLoggedIn as unknown as jest.Mock;
const useUserInfoLoadedMock = useUserInfoLoaded as unknown as jest.Mock;

describe('useSSID', () => {
  let languageValue = 'en';
  let userInfoLoadedValue = false;
  let isLoggedInValue = false;

  const setWidgetMode = (v: boolean) => {
    const widgetModule = jest.requireMock('@namespace/widget') as {
      setWidgetMode: (value: boolean) => void;
    };
    widgetModule.setWidgetMode(v);
  };

  beforeEach(() => {
    jest.clearAllMocks();

    languageValue = 'en';
    userInfoLoadedValue = false;
    isLoggedInValue = false;

    setWidgetMode(false);

    // Reset widget store state
    useWidgetStore.setState({ ssid: undefined });

    useI18nMock.mockImplementation(() => ({ language: languageValue }));
    useUserInfoLoadedMock.mockImplementation(() => ({
      userInfoLoaded: userInfoLoadedValue
    }));
    useIsLoggedInMock.mockImplementation(() => isLoggedInValue);

    getCookieMock.mockReturnValue('cookie-ssid');
  });

  it('does nothing when userInfoLoaded=false', () => {
    userInfoLoadedValue = false;

    const { unmount } = renderHook(() => useSSID());

    expect(bulletSubscribeMock).not.toHaveBeenCalled();

    unmount();

    expect(bulletUnsubscribeMock).not.toHaveBeenCalled();
  });

  it('NON-WIDGET: subscribes with cookie ssid and unsubscribes on unmount', () => {
    userInfoLoadedValue = true;
    setWidgetMode(false);
    getCookieMock.mockReturnValue('cookie-ssid');

    const { unmount } = renderHook(() => useSSID());

    expect(getCookieMock).toHaveBeenCalledWith(COOKIES_KEYS.PHPSESSID);

    expect(bulletSubscribeMock).toHaveBeenCalledWith({
      name: 'user-ssid',
      types: [],
      message: { user_ssid: 'cookie-ssid' },
      callback: expect.any(Function)
    });

    unmount();

    expect(bulletUnsubscribeMock).toHaveBeenCalledWith('user-ssid');
  });

  it('WIDGET: uses widget ssid, does not read cookie', () => {
    userInfoLoadedValue = true;
    setWidgetMode(true);

    useWidgetStore.setState({ ssid: 'widget-ssid' });

    renderHook(() => useSSID());

    expect(getCookieMock).not.toHaveBeenCalled();

    expect(bulletSubscribeMock).toHaveBeenCalledWith(
      expect.objectContaining({
        message: { user_ssid: 'widget-ssid' }
      })
    );
  });

  it('unsubscribes even if ssid is missing (userInfoLoaded=true)', () => {
    userInfoLoadedValue = true;
    setWidgetMode(false);
    getCookieMock.mockReturnValue(undefined);

    useWidgetStore.setState({ ssid: undefined });

    const { unmount } = renderHook(() => useSSID());

    expect(bulletSubscribeMock).not.toHaveBeenCalled();

    unmount();

    expect(bulletUnsubscribeMock).toHaveBeenCalledWith('user-ssid');
  });

  it('re-subscribes when dependencies change (language)', () => {
    userInfoLoadedValue = true;
    setWidgetMode(false);
    getCookieMock.mockReturnValue('cookie-ssid');

    const { rerender, unmount } = renderHook(() => useSSID());

    expect(bulletSubscribeMock).toHaveBeenCalledTimes(1);
    expect(bulletUnsubscribeMock).toHaveBeenCalledTimes(0);

    languageValue = 'fr';
    rerender();

    expect(bulletUnsubscribeMock).toHaveBeenCalledTimes(1);
    expect(bulletSubscribeMock).toHaveBeenCalledTimes(2);

    unmount();

    expect(bulletUnsubscribeMock).toHaveBeenCalledTimes(2);
  });
});
