import { renderHook } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import { useScript } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useSupportChat } from './index';

jest.mock('@namespace/cms', () => {
  const React = jest.requireActual('react');
  return {
    SiteSettingsContext: React.createContext(undefined)
  };
});

jest.mock('@namespace/helpers', () => ({
  useScript: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

const useScriptMock = useScript as jest.Mock;
const useI18nMock = useI18n as jest.Mock;

describe('useSupportChat', () => {
  beforeEach(() => {
    useI18nMock.mockReturnValue({ language: 'en' });
  });

  it('sets locale and loads support chat script', () => {
    const setLocale = jest.fn();
    const zE = jest.fn() as ZendeskAPI;
    zE.setLocale = setLocale;
    window.zE = zE;

    const settings = {
      supportSettings: {
        supportChat: { foo: 'bar' }
      }
    };

    const callback = jest.fn();

    renderHook(() => useSupportChat(callback), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[settings]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });

    expect(setLocale).toHaveBeenCalledWith('en');
    expect(useScriptMock).toHaveBeenCalledWith(
      settings.supportSettings.supportChat,
      callback
    );
  });

  it('does not set locale when zE is missing', () => {
    window.zE = undefined as unknown as Window['zE'];

    renderHook(() => useSupportChat(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[{}]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });

    expect(useScriptMock).toHaveBeenCalled();
  });

  it('handles missing settings and default callback', () => {
    const setLocale = jest.fn();
    const zE = jest.fn() as ZendeskAPI;
    zE.setLocale = setLocale;
    window.zE = zE;
    useScriptMock.mockImplementation((_config, cb) => cb());

    renderHook(() => useSupportChat(), {
      wrapper: ({ children }) => (
        <SiteSettingsContext.Provider value={[undefined]}>
          {children}
        </SiteSettingsContext.Provider>
      )
    });

    expect(setLocale).toHaveBeenCalledWith('en');
    expect(useScriptMock).toHaveBeenCalled();
  });
});
