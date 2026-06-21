import React from 'react';
import { useLocation, useNavigate } from 'react-router';
import { renderHook } from '@testing-library/react';
import { SiteSettingsContext } from '@namespace/cms';
import {
  getAvailableLanguageFromPath,
  updateUrlLang,
  useI18nStore
} from '@namespace/i18n';
import { useSyncLangUrlStore } from './index';

jest.mock('react-router', () => ({
  useNavigate: jest.fn(),
  useLocation: jest.fn()
}));

type SiteConfig = {
  languages?: string[];
};

type OtherSettings = {
  hiddenLanguageInUrl?: string;
};

type SiteSettings = {
  siteConfig?: SiteConfig;
  otherSettings?: OtherSettings;
};

jest.mock('@namespace/cms', () => {
  const ReactActual = jest.requireActual<typeof import('react')>('react');

  const mockedSiteSettingsContext = ReactActual.createContext<
    [SiteSettings | undefined]
  >([undefined]);

  return { SiteSettingsContext: mockedSiteSettingsContext };
});

jest.mock('@namespace/i18n', () => ({
  getAvailableLanguageFromPath: jest.fn(),
  updateUrlLang: jest.fn(),
  useI18nStore: jest.fn()
}));

const useI18nStoreMocked = useI18nStore as unknown as jest.Mock;
const getAvailableLanguageFromPathMocked =
  getAvailableLanguageFromPath as unknown as jest.Mock;
const updateUrlLangMocked = updateUrlLang as unknown as jest.Mock;

type PageWrapperArgs = {
  settings?: SiteSettings;
};

const makeWrapper =
  ({ settings }: PageWrapperArgs): React.FC<React.PropsWithChildren> =>
  ({ children }) =>
    React.createElement(
      SiteSettingsContext.Provider,
      { value: [settings] },
      children
    );

describe('useSyncLangUrlStore', () => {
  const navigateMock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (useNavigate as jest.Mock).mockReturnValue(navigateMock);
    (useLocation as jest.Mock).mockReturnValue({ pathname: '/en/home' });

    useI18nStoreMocked.mockReturnValue({
      language: 'en',
      isTranslationsInitialized: true
    });

    getAvailableLanguageFromPathMocked.mockReturnValue(undefined);
    updateUrlLangMocked.mockReturnValue('/en/home');
  });

  it('does nothing when translations are not initialized', () => {
    useI18nStoreMocked.mockReturnValue({
      language: 'en',
      isTranslationsInitialized: false
    });

    const wrapper = makeWrapper({
      settings: {
        siteConfig: { languages: ['en', 'uk'] },
        otherSettings: { hiddenLanguageInUrl: 'en' }
      }
    });

    renderHook(() => useSyncLangUrlStore(), { wrapper });

    expect(updateUrlLangMocked).not.toHaveBeenCalled();
    expect(navigateMock).not.toHaveBeenCalled();
  });

  it('navigates when urlLang differs from store language', () => {
    getAvailableLanguageFromPathMocked.mockReturnValue('uk');
    updateUrlLangMocked.mockReturnValue('/uk/home');

    const wrapper = makeWrapper({
      settings: {
        siteConfig: { languages: ['en', 'uk'] },
        otherSettings: { hiddenLanguageInUrl: 'en' }
      }
    });

    renderHook(() => useSyncLangUrlStore(), { wrapper });

    expect(getAvailableLanguageFromPathMocked).toHaveBeenCalledWith(
      '/en/home',
      ['en', 'uk']
    );

    expect(updateUrlLangMocked).toHaveBeenCalledWith(
      window.location,
      'en',
      'en'
    );

    expect(navigateMock).toHaveBeenCalledWith('/uk/home', { replace: true });
  });

  it('does not navigate when urlLang equals store language', () => {
    getAvailableLanguageFromPathMocked.mockReturnValue('en');

    const wrapper = makeWrapper({
      settings: {
        siteConfig: { languages: ['en', 'uk'] },
        otherSettings: { hiddenLanguageInUrl: 'uk' }
      }
    });

    renderHook(() => useSyncLangUrlStore(), { wrapper });

    expect(updateUrlLangMocked).not.toHaveBeenCalled();
    expect(navigateMock).not.toHaveBeenCalled();
  });

  it('does not navigate when urlLang is missing (no path lang and no hidden lang)', () => {
    getAvailableLanguageFromPathMocked.mockReturnValue(undefined);

    const wrapper = makeWrapper({
      settings: {
        siteConfig: { languages: ['en', 'uk'] },
        otherSettings: {}
      }
    });

    renderHook(() => useSyncLangUrlStore(), { wrapper });

    expect(updateUrlLangMocked).not.toHaveBeenCalled();
    expect(navigateMock).not.toHaveBeenCalled();
  });

  it('passes empty string to updateUrlLang when hiddenLanguageInUrl is undefined', () => {
    getAvailableLanguageFromPathMocked.mockReturnValue('uk');
    updateUrlLangMocked.mockReturnValue('/uk/home');

    const wrapper = makeWrapper({
      settings: {
        siteConfig: { languages: ['en', 'uk'] },
        otherSettings: { hiddenLanguageInUrl: undefined }
      }
    });

    renderHook(() => useSyncLangUrlStore(), { wrapper });

    expect(updateUrlLangMocked).toHaveBeenCalledWith(window.location, 'en', '');
    expect(navigateMock).toHaveBeenCalledWith('/uk/home', { replace: true });
  });
});
