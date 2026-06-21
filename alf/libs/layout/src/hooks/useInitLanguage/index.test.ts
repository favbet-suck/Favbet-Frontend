import React from 'react';
import { useLocation, useNavigate } from 'react-router';
import { renderHook } from '@testing-library/react';
import {
  SiteSettingsContext,
  useCookieManagementEnabled
} from '@namespace/cms';
import { useGetPlatform } from '@namespace/device';
import { getCookie } from '@namespace/helpers';
import {
  getAvailableLanguageFromPath,
  getBrowserLanguage,
  i18nActions,
  updateUrlLang,
  useI18nStore
} from '@namespace/i18n';
import { useInitLanguage } from './index';

jest.mock('../useSyncLangUrlStore', () => ({
  useSyncLangUrlStore: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('react-router', () => ({
  useNavigate: jest.fn(),
  useLocation: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: {},
  useCookieManagementEnabled: jest.fn()
}));

jest.mock('@namespace/device', () => ({
  useGetPlatform: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  getAvailableLanguageFromPath: jest.fn(),
  getBrowserLanguage: jest.fn(),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  },
  updateUrlLang: jest.fn(),
  useI18nStore: {
    getState: jest.fn()
  }
}));

jest.mock('@namespace/helpers', () => ({
  getCookie: jest.fn(),
  COOKIES_KEYS: {
    LANGUAGE: 'language'
  },
  IS_PRERENDER: false
}));

describe('useInitLanguage', () => {
  const mockNavigate = jest.fn();
  const mockLocation = { pathname: '/en/home' };
  const mockSetInitialLangTranslations = jest.fn();

  const mockSiteSettings = {
    siteConfig: {
      defaultLanguage: 'en',
      languages: ['en', 'fr', 'es'],
      useBrowserLanguage: true
    },
    otherSettings: {
      isReplaceRuBrowserLanguage: false,
      hiddenLanguageInUrl: 'hidden',
      isLoadFallbackTranslations: true
    }
  };

  beforeEach(() => {
    jest.clearAllMocks();

    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);
    (useLocation as jest.Mock).mockReturnValue(mockLocation);

    (useGetPlatform as jest.Mock).mockReturnValue('web');

    (useI18nStore.getState as jest.Mock).mockReturnValue({
      isTranslationsInitialized: false
    });

    (i18nActions.SET_INITIAL_LANG_TRANSLATIONS as jest.Mock).mockImplementation(
      mockSetInitialLangTranslations
    );

    (React.useContext as jest.Mock).mockImplementation((ctx) => {
      if (ctx === SiteSettingsContext) {
        return [mockSiteSettings];
      }
      return [undefined];
    });
  });

  it('should initialize language and navigate to updated URL', async () => {
    (updateUrlLang as jest.Mock).mockReturnValue('/fr/home');
    (getBrowserLanguage as jest.Mock).mockReturnValue('fr');
    (getCookie as jest.Mock).mockReturnValue('en');
    (getAvailableLanguageFromPath as jest.Mock).mockReturnValue('es');
    (useCookieManagementEnabled as jest.Mock).mockReturnValue(true);

    renderHook(() => useInitLanguage(true));

    await Promise.resolve();

    expect(updateUrlLang).toHaveBeenCalledWith(mockLocation, 'es', 'hidden');
    expect(mockNavigate).toHaveBeenCalledWith('/fr/home', { replace: true });
    expect(mockSetInitialLangTranslations).toHaveBeenCalledWith({
      lang: 'es',
      cookieManagementEnabled: true,
      isLoadFallbackTranslations: true,
      platform: 'web'
    });
  });

  it('should not initialize language if site settings are not ready', async () => {
    renderHook(() => useInitLanguage(false));

    await Promise.resolve();

    expect(mockNavigate).not.toHaveBeenCalled();
    expect(mockSetInitialLangTranslations).not.toHaveBeenCalled();
  });
});
