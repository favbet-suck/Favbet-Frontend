import { act, renderHook } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import { useLiveChat } from './index';

const renderUseLiveChat = (supportSettings?: Record<string, unknown>) =>
  renderHook(() => useLiveChat(), {
    wrapper: ({ children }) => (
      <SiteSettingsContext.Provider
        value={[
          {
            supportSettings
          }
        ]}
      >
        {children}
      </SiteSettingsContext.Provider>
    )
  });

const renderUseLiveChatWithSettings = (settings?: Record<string, unknown>) =>
  renderHook(() => useLiveChat(), {
    wrapper: ({ children }) => (
      <SiteSettingsContext.Provider value={[settings]}>
        {children}
      </SiteSettingsContext.Provider>
    )
  });

describe('useLiveChat', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
    window.LiveChatWidget = undefined;
    window.LC_API = undefined;
  });

  it('auto-loads chat when dynamic loading is disabled', async () => {
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    window.LiveChatWidget = {
      on: jest.fn((_event: string, cb: () => void) => cb())
    };

    renderUseLiveChat({
      liveChat: { license: 'lic' },
      isDynamicLoading: false
    });

    await act(async () => {
      await Promise.resolve();
    });

    expect(logSpy).toHaveBeenCalledWith('LiveChat loaded');
    logSpy.mockRestore();
  });

  it('handles missing settings gracefully', () => {
    renderUseLiveChatWithSettings(undefined);

    act(() => {
      window.ShowSupport?.();
    });

    expect(window.ShowSupport).toBeDefined();
  });

  it('opens chat window on ShowSupport', async () => {
    window.LiveChatWidget = {
      on: jest.fn((_event: string, cb: () => void) => cb())
    };
    window.LC_API = {
      open_chat_window: jest.fn()
    };

    renderUseLiveChat({ liveChat: { license: 'lic' }, isDynamicLoading: true });

    await act(async () => {
      await window.ShowSupport?.();
    });

    expect(window.LC_API.open_chat_window).toHaveBeenCalledTimes(1);
  });

  it('returns early when __lc is already defined', async () => {
    window.LC_API = {
      open_chat_window: jest.fn()
    };
    renderUseLiveChat({ liveChat: { license: 'lic' }, isDynamicLoading: true });

    await act(async () => {
      await window.ShowSupport?.();
    });

    const script = document.querySelector(
      'script[src="https://cdn.livechatinc.com/tracking.js"]'
    );
    expect(script).toBeNull();
    expect(window.LC_API.open_chat_window).toHaveBeenCalledTimes(1);
  });

  it('logs error when open_chat_window throws', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    window.LiveChatWidget = {
      on: jest.fn((_event: string, cb: () => void) => cb())
    };
    window.LC_API = {
      open_chat_window: jest.fn(() => {
        throw new Error('fail');
      })
    };

    renderUseLiveChat({ liveChat: { license: 'lic' }, isDynamicLoading: true });

    await act(async () => {
      await window.ShowSupport?.();
    });

    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
