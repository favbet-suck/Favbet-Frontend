import { useLocation, useSearchParams } from 'react-router';
import { renderHook } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import { getAvailableLanguageFromPath, useI18n } from '@namespace/i18n';
import { useOpenChat } from '../useOpenChat';
import { useAutoOpenSupport } from './index';

jest.mock('react-router', () => ({
  useLocation: jest.fn().mockReturnValue({ pathname: '/en/some' }),
  useSearchParams: jest.fn().mockReturnValue([new URLSearchParams(), jest.fn()])
}));

jest.mock('@namespace/i18n', () => ({
  getAvailableLanguageFromPath: jest.fn().mockReturnValue('en'),
  useI18n: jest.fn().mockReturnValue({ language: 'en' })
}));

jest.mock('../useOpenChat', () => ({
  __esModule: true,
  useOpenChat: jest.fn().mockReturnValue({ openChat: jest.fn() })
}));

const useSearchParamsMock = useSearchParams as jest.MockedFunction<
  typeof useSearchParams
>;
const useLocationMock = useLocation as unknown as jest.Mock;
const getAvailableLanguageFromPathMock =
  getAvailableLanguageFromPath as unknown as jest.Mock;
const useI18nMock = useI18n as unknown as jest.Mock;
const useOpenChatMock = useOpenChat as unknown as jest.Mock;

const renderUseAutoOpenSupport = (settings?: {
  siteConfig?: { languages?: string[] };
}) =>
  renderHook(() => useAutoOpenSupport(), {
    wrapper: ({ children }) => (
      <SiteSettingsContext.Provider value={[settings]}>
        {children}
      </SiteSettingsContext.Provider>
    )
  });

describe('useAutoOpenSupport', () => {
  const mockOpenChat = jest.fn();
  const mockSetSearchParams = jest.fn();

  beforeEach(() => {
    useOpenChatMock.mockReturnValue({ openChat: mockOpenChat });
    useI18nMock.mockReturnValue({ language: 'en' });
    useLocationMock.mockReturnValue({ pathname: '/en/some' });
  });

  it('does nothing when url language is not available', () => {
    getAvailableLanguageFromPathMock.mockReturnValue(null);
    useSearchParamsMock.mockReturnValue([
      new URLSearchParams('showSupport=true'),
      mockSetSearchParams
    ]);

    renderUseAutoOpenSupport({ siteConfig: { languages: ['en'] } });

    expect(mockOpenChat).not.toHaveBeenCalled();
    expect(mockSetSearchParams).not.toHaveBeenCalled();
  });

  it('does nothing when showSupport is missing', () => {
    getAvailableLanguageFromPathMock.mockReturnValue('en');
    useSearchParamsMock.mockReturnValue([
      new URLSearchParams('foo=bar'),
      mockSetSearchParams
    ]);

    renderUseAutoOpenSupport({ siteConfig: { languages: ['en'] } });

    expect(mockOpenChat).not.toHaveBeenCalled();
    expect(mockSetSearchParams).not.toHaveBeenCalled();
  });

  it('does nothing when showSupport is not true', () => {
    getAvailableLanguageFromPathMock.mockReturnValue('en');
    useSearchParamsMock.mockReturnValue([
      new URLSearchParams('showSupport=false'),
      mockSetSearchParams
    ]);

    renderUseAutoOpenSupport({ siteConfig: { languages: ['en'] } });

    expect(mockOpenChat).not.toHaveBeenCalled();
    expect(mockSetSearchParams).not.toHaveBeenCalled();
  });

  it('opens chat and removes showSupport from search params', () => {
    getAvailableLanguageFromPathMock.mockReturnValue('en');
    useSearchParamsMock.mockReturnValue([
      new URLSearchParams('showSupport=true&foo=bar'),
      mockSetSearchParams
    ]);

    renderUseAutoOpenSupport({ siteConfig: { languages: ['en'] } });

    expect(mockOpenChat).toHaveBeenCalledTimes(1);
    expect(mockSetSearchParams).toHaveBeenCalledTimes(1);

    const [nextParams, options] = mockSetSearchParams.mock.calls[0];
    expect(nextParams.get('showSupport')).toBeNull();
    expect(nextParams.get('foo')).toEqual('bar');
    expect(options).toEqual({ replace: true });
  });

  it('uses default settings when SiteSettingsContext is undefined', () => {
    getAvailableLanguageFromPathMock.mockReturnValue('en');
    useSearchParamsMock.mockReturnValue([
      new URLSearchParams('showSupport=true'),
      mockSetSearchParams
    ]);

    renderUseAutoOpenSupport(undefined);

    expect(mockOpenChat).toHaveBeenCalledTimes(1);
  });

  it('uses default languages when siteConfig is missing', () => {
    getAvailableLanguageFromPathMock.mockReturnValue('en');
    useSearchParamsMock.mockReturnValue([
      new URLSearchParams('showSupport=true'),
      mockSetSearchParams
    ]);

    renderUseAutoOpenSupport({});

    expect(mockOpenChat).toHaveBeenCalledTimes(1);
  });
});
