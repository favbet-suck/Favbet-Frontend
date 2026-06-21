import { act, renderHook } from '@testing-library/react';
import { SiteSettingsContext, useSupportParamsSettings } from '@namespace/cms';
import { FRESH_CHAT, SENDER_CHAT, ZENDESK_CHAT } from '../../constants';
import { useSupport } from './index';

jest.mock('@namespace/cms', () => {
  const actual = jest.requireActual('@namespace/cms');
  return {
    ...actual,
    useSupportParamsSettings: jest.fn()
  };
});

const useSupportParamsSettingsMock = useSupportParamsSettings as jest.Mock;

describe('useSupport', () => {
  beforeEach(() => {
    window.fcWidget = {
      init: jest.fn(),
      setConfig: jest.fn(),
      open: jest.fn(),
      on: jest.fn(),
      off: jest.fn(),
      isInitialized: jest.fn().mockReturnValue(false),
      setExternalId: jest.fn(),
      user: {
        setFirstName: jest.fn(),
        setEmail: jest.fn(),
        setLocale: jest.fn(),
        setProperties: jest.fn(),
        isExists: jest.fn().mockResolvedValue({ data: true }),
        clear: jest.fn()
      },
      close: jest.fn()
    };
  });

  it('returns sender chat by default', () => {
    useSupportParamsSettingsMock.mockReturnValue({});
    const settings = { siteConfig: { supportChatName: SENDER_CHAT } };

    const { result } = renderHook(() => useSupport(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[settings]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });

    expect(result.current.chatName).toEqual(SENDER_CHAT);
    expect(result.current.isSender).toEqual(true);
    expect(result.current.isFreshChat).toEqual(false);
    expect(result.current.isZendesk).toEqual(false);
  });

  it('defaults to sender when settings are missing', () => {
    useSupportParamsSettingsMock.mockReturnValue({});

    const { result } = renderHook(() => useSupport(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[undefined]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });

    expect(result.current.chatName).toEqual(SENDER_CHAT);
  });

  it('uses support params chat override', () => {
    useSupportParamsSettingsMock.mockReturnValue({ chat: ZENDESK_CHAT });
    const settings = { siteConfig: { supportChatName: SENDER_CHAT } };

    const { result } = renderHook(() => useSupport(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[settings]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });

    expect(result.current.chatName).toEqual(ZENDESK_CHAT);
    expect(result.current.isZendesk).toEqual(true);
  });

  it('logs out from fresh chat when user exists', async () => {
    useSupportParamsSettingsMock.mockReturnValue({ chat: FRESH_CHAT });

    const { result } = renderHook(() => useSupport(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[{}]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });

    await act(async () => {
      result.current.logout();
    });

    expect(window.fcWidget?.user.isExists).toHaveBeenCalledTimes(1);
    expect(window.fcWidget?.user.clear).toHaveBeenCalledTimes(1);
    expect(window.fcWidget?.close).toHaveBeenCalledTimes(1);
  });

  it('closes fresh chat when user does not exist', async () => {
    useSupportParamsSettingsMock.mockReturnValue({ chat: FRESH_CHAT });
    window.fcWidget = {
      init: jest.fn(),
      setConfig: jest.fn(),
      open: jest.fn(),
      on: jest.fn(),
      off: jest.fn(),
      isInitialized: jest.fn().mockReturnValue(false),
      setExternalId: jest.fn(),
      user: {
        setFirstName: jest.fn(),
        setEmail: jest.fn(),
        setLocale: jest.fn(),
        setProperties: jest.fn(),
        isExists: jest.fn().mockResolvedValue({ data: false }),
        clear: jest.fn()
      },
      close: jest.fn()
    };

    const { result } = renderHook(() => useSupport(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[{}]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });

    await act(async () => {
      result.current.logout();
    });

    expect(window.fcWidget?.user.clear).not.toHaveBeenCalled();
    expect(window.fcWidget?.close).toHaveBeenCalledTimes(1);
  });

  it('does nothing on logout for non-fresh chat', async () => {
    useSupportParamsSettingsMock.mockReturnValue({ chat: SENDER_CHAT });

    const { result } = renderHook(() => useSupport(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[{}]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });

    await act(async () => {
      result.current.logout();
    });

    expect(window.fcWidget?.user.isExists).not.toHaveBeenCalled();
    expect(window.fcWidget?.close).not.toHaveBeenCalled();
  });

  it('handles missing widget during logout', async () => {
    useSupportParamsSettingsMock.mockReturnValue({ chat: FRESH_CHAT });
    window.fcWidget = undefined;

    const { result } = renderHook(() => useSupport(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[{}]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });

    await act(async () => {
      result.current.logout();
    });

    expect(window.fcWidget).toBeUndefined();
  });
});
