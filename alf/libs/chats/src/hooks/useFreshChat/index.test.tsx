import { act, renderHook, waitFor } from '@testing-library/react';
import { SiteSettingsContext, useSupportParamsSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { updateFreshChatUser } from '../../api/updateFreshChatUserData';
import { useFreshChat } from './index';
import { useFreshChatUserData } from './useFreshChatUserData';

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: { SUPPORT: 'SUPPORT' },
  logAction: jest.fn()
}));

jest.mock('@namespace/cms', () => {
  const React = jest.requireActual('react');
  return {
    SiteSettingsContext: React.createContext(undefined),
    useSupportParamsSettings: jest.fn()
  };
});

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn(),
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('./useFreshChatUserData', () => ({
  __esModule: true,
  useFreshChatUserData: jest.fn()
}));

jest.mock('../../api/updateFreshChatUserData', () => ({
  updateFreshChatUser: jest.fn()
}));

const useSupportParamsSettingsMock =
  useSupportParamsSettings as unknown as jest.Mock;
const asyncAttemptMock = asyncAttempt as unknown as jest.Mock;
const useI18nMock = useI18n as unknown as jest.Mock;
const useFreshChatUserDataMock = useFreshChatUserData as unknown as jest.Mock;

const renderUseFreshChat = (supportFreshChat?: {
  supportedLanguages?: string[];
  defaultLanguage?: string;
}) =>
  renderHook(() => useFreshChat(), {
    wrapper: ({ children }) => (
      <SiteSettingsContext.Provider
        value={[
          {
            supportSettings: {
              supportFreshChat
            }
          }
        ]}
      >
        {children}
      </SiteSettingsContext.Provider>
    )
  });

const renderUseFreshChatWithSettings = (settings?: Record<string, unknown>) =>
  renderHook(() => useFreshChat(), {
    wrapper: ({ children }) => (
      <SiteSettingsContext.Provider value={[settings]}>
        {children}
      </SiteSettingsContext.Provider>
    )
  });

describe('useFreshChat', () => {
  const handlers: Record<string, (payload?: unknown) => void> = {};
  const fcWidget = {
    init: jest.fn(),
    setConfig: jest.fn(),
    open: jest.fn(),
    isInitialized: jest.fn().mockReturnValue(false),
    on: jest.fn((event: string, cb: (payload?: unknown) => void) => {
      handlers[event] = cb;
    }),
    off: jest.fn(),
    setExternalId: jest.fn(),
    user: {
      setFirstName: jest.fn(),
      setEmail: jest.fn(),
      setLocale: jest.fn(),
      setProperties: jest.fn()
    }
  };

  beforeEach(() => {
    document.head.innerHTML = '';
    document.body.innerHTML = '';
    window.fcSettings = undefined;
    window.fcWidgetMessengerConfig = undefined;
    Object.keys(handlers).forEach((key) => delete handlers[key]);
    fcWidget.isInitialized.mockReturnValue(false);
    window.fcWidget = fcWidget as unknown as FreshChatWidget;
    useDeviceStore.setState({
      isDesktop: true
    });
    useI18nMock.mockReturnValue({ language: 'en' });
    useUserStore.setState({ id: 123 });
    useSupportParamsSettingsMock.mockReturnValue({
      token: 'token',
      host: 'host',
      jsSDKSrc: 'sdk.js',
      enableVipGroupParam: true
    });
    useFreshChatUserDataMock.mockReturnValue({
      data: {
        externalId: 'ext',
        firstName: 'John',
        email: 'john@example.com',
        isVip: true,
        phoneCode: '1',
        phoneNumber: '123456',
        vipStatus: 'VIP'
      }
    });
  });

  const triggerFreshChatLoad = async () => {
    const promise = window.ShowSupport?.();
    const script = Array.from(document.querySelectorAll('script')).find(
      (node) => (node as HTMLScriptElement).src.includes('sdk.js')
    ) as HTMLScriptElement | undefined;
    if (!script) {
      throw new Error('FreshChat script not found');
    }
    script.dispatchEvent(new Event('load'));
    window.fcSettings?.onInit?.();
    await promise;
  };

  it('loads script and initializes chat on ShowSupport', async () => {
    renderUseFreshChat({ supportedLanguages: ['en'], defaultLanguage: 'uk' });

    await act(async () => {
      await triggerFreshChatLoad();
    });

    expect(fcWidget.init).toHaveBeenCalledWith({
      token: 'token',
      host: 'host'
    });
    expect(fcWidget.open).toHaveBeenCalledTimes(1);
    expect(window.fcWidgetMessengerConfig?.host).toEqual('host');
    expect(window.fcWidgetMessengerConfig?.token).toEqual('token');

    await waitFor(() =>
      expect(fcWidget.on).toHaveBeenCalledWith(
        'user:created',
        expect.any(Function)
      )
    );
    expect(fcWidget.on).toHaveBeenCalledWith(
      'widget:loaded',
      expect.any(Function)
    );
  });

  it('handles missing settings safely', async () => {
    renderUseFreshChatWithSettings(undefined);

    await act(async () => {
      await triggerFreshChatLoad();
    });

    expect(fcWidget.open).toHaveBeenCalledTimes(1);
  });

  it('skips widget init when widget is missing on script load', async () => {
    renderUseFreshChat();

    await act(async () => {
      const promise = window.ShowSupport?.();
      const script = Array.from(document.querySelectorAll('script')).find(
        (node) => (node as HTMLScriptElement).src.includes('sdk.js')
      ) as HTMLScriptElement | undefined;
      if (!script) {
        throw new Error('FreshChat script not found');
      }
      window.fcWidget = undefined;
      script.dispatchEvent(new Event('load'));
      await promise;
    });

    expect(fcWidget.init).not.toHaveBeenCalled();
  });

  it('opens chat when widget is already initialized', () => {
    fcWidget.isInitialized.mockReturnValue(true);
    renderUseFreshChat();

    window.ShowSupport?.();

    expect(fcWidget.open).toHaveBeenCalledTimes(1);
  });

  it('sets chat language using supportedLanguages', async () => {
    renderUseFreshChat({ supportedLanguages: ['en'], defaultLanguage: 'uk' });

    await act(async () => {
      await triggerFreshChatLoad();
    });

    handlers['widget:loaded']?.();

    await waitFor(() =>
      expect(fcWidget.user.setLocale).toHaveBeenCalledWith('en')
    );
  });

  it('falls back to default language when current is unsupported', async () => {
    useI18nMock.mockReturnValue({ language: 'ru' });
    renderUseFreshChat({ supportedLanguages: ['en'], defaultLanguage: 'uk' });

    await act(async () => {
      await triggerFreshChatLoad();
    });

    handlers['widget:loaded']?.();

    await waitFor(() =>
      expect(fcWidget.user.setLocale).toHaveBeenCalledWith('uk')
    );
  });

  it('updates fresh chat user on user:created event', async () => {
    renderUseFreshChat();

    await act(async () => {
      await triggerFreshChatLoad();
    });

    handlers['user:created']?.({ status: 200, data: { restoreId: 'r1' } });

    await waitFor(() =>
      expect(asyncAttemptMock).toHaveBeenCalledWith(updateFreshChatUser, {
        restoreId: 'r1'
      })
    );
  });

  it('skips setting vip group when disabled', async () => {
    useSupportParamsSettingsMock.mockReturnValue({
      token: 'token',
      host: 'host',
      jsSDKSrc: 'sdk.js',
      enableVipGroupParam: false
    });

    renderUseFreshChat();

    await act(async () => {
      await triggerFreshChatLoad();
    });

    handlers['widget:loaded']?.();

    await waitFor(() => {
      const props = fcWidget.user.setProperties.mock.calls[0]?.[0];
      expect(props?.cf_vip_group).toBeUndefined();
    });
  });

  it('skips updating user when event is not successful', async () => {
    renderUseFreshChat();

    await act(async () => {
      await triggerFreshChatLoad();
    });

    handlers['user:created']?.({ status: 500, data: { restoreId: 'r1' } });

    await waitFor(() => expect(asyncAttemptMock).not.toHaveBeenCalled());
  });

  it('initializes without user data when missing', async () => {
    useFreshChatUserDataMock.mockReturnValue({});
    renderUseFreshChat();

    await act(async () => {
      await triggerFreshChatLoad();
    });

    handlers['widget:loaded']?.();

    await waitFor(() =>
      expect(fcWidget.user.setProperties).not.toHaveBeenCalled()
    );
  });

  it('skips updating user when externalId is missing', async () => {
    useFreshChatUserDataMock.mockReturnValue({ data: {} });
    renderUseFreshChat();

    await act(async () => {
      await triggerFreshChatLoad();
    });

    handlers['user:created']?.({ status: 200, data: { restoreId: 'r1' } });

    await waitFor(() => expect(asyncAttemptMock).not.toHaveBeenCalled());
  });

  it('ignores user:created event without payload', async () => {
    renderUseFreshChat();

    await act(async () => {
      await triggerFreshChatLoad();
    });

    handlers['user:created']?.();

    await waitFor(() => expect(asyncAttemptMock).not.toHaveBeenCalled());
  });

  it('skips updating user when user data is undefined', async () => {
    useFreshChatUserDataMock.mockReturnValue(undefined);
    renderUseFreshChat();

    await act(async () => {
      await triggerFreshChatLoad();
    });

    handlers['user:created']?.({ status: 200, data: { restoreId: 'r1' } });

    await waitFor(() => expect(asyncAttemptMock).not.toHaveBeenCalled());
  });

  it('handles settings without support settings', async () => {
    renderUseFreshChat({});

    await act(async () => {
      await triggerFreshChatLoad();
    });

    expect(fcWidget.open).toHaveBeenCalledTimes(1);
  });

  it('cleans up widget event handlers on unmount', async () => {
    const { unmount } = renderUseFreshChat();

    await act(async () => {
      await triggerFreshChatLoad();
    });

    unmount();

    expect(fcWidget.off).toHaveBeenCalledWith('widget:loaded');
    expect(fcWidget.off).toHaveBeenCalledWith('user:created');
  });

  it('skips script injection when a load is already in progress', () => {
    renderUseFreshChat();

    window.ShowSupport?.();
    window.ShowSupport?.();

    expect(document.querySelectorAll('script').length).toEqual(1);
  });

  it('allows retry after script load error', () => {
    renderUseFreshChat();

    window.ShowSupport?.();
    const script = Array.from(document.querySelectorAll('script')).find(
      (node) => (node as HTMLScriptElement).src.includes('sdk.js')
    ) as HTMLScriptElement;

    script.dispatchEvent(new Event('error'));
    window.ShowSupport?.();

    expect(document.querySelectorAll('script').length).toEqual(2);
  });
});
