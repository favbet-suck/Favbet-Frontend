import { useContext, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  SiteSettingsContext,
  useCookieManagementEnabled
} from '@namespace/cms';
import { useGetPlatform } from '@namespace/device';
import { COOKIES_KEYS, getCookie, IS_PRERENDER } from '@namespace/helpers';
import {
  getAvailableLanguageFromPath,
  getBrowserLanguage,
  i18nActions,
  updateUrlLang,
  useI18nStore
} from '@namespace/i18n';
import { useSyncLangUrlStore } from '../useSyncLangUrlStore';

const { SET_INITIAL_LANG_TRANSLATIONS } = i18nActions;

type SiteConfig = {
  defaultLanguage?: string;
  languages?: string[];
  useBrowserLanguage?: boolean;
  prerenderLang?: string;
};

type OtherSettings = {
  isReplaceRuBrowserLanguage?: boolean;
  hiddenLanguageInUrl?: string;
  isLoadFallbackTranslations?: boolean;
};

type SiteSettings = {
  siteConfig?: SiteConfig;
  otherSettings?: OtherSettings;
};

export const useInitLanguage = (isSiteSettingsReady: boolean): void => {
  const navigate = useNavigate();
  const location = useLocation();

  const [settings] = useContext(
    SiteSettingsContext as unknown as React.Context<[SiteSettings | undefined]>
  );

  const { siteConfig = {}, otherSettings = {} } = settings || {};
  const {
    isReplaceRuBrowserLanguage = false,
    hiddenLanguageInUrl,
    isLoadFallbackTranslations
  } = otherSettings;
  const {
    defaultLanguage,
    languages = [],
    useBrowserLanguage = true,
    prerenderLang
  } = siteConfig;

  const cookieManagementEnabled = useCookieManagementEnabled();
  const platform = useGetPlatform();

  useEffect(() => {
    (async () => {
      const { isTranslationsInitialized } = useI18nStore.getState();
      if (isSiteSettingsReady && !isTranslationsInitialized) {
        const browserLanguage = getBrowserLanguage();
        const langInCookie = getCookie(COOKIES_KEYS.LANGUAGE);

        const availableBrowserLanguage = (languages as string[]).find(
          (lang: string) => browserLanguage.includes(lang)
        );

        const finalBrowserLanguage =
          isReplaceRuBrowserLanguage && availableBrowserLanguage === 'ru'
            ? 'uk'
            : availableBrowserLanguage;

        const languageFromPath = getAvailableLanguageFromPath(
          location.pathname,
          languages
        );

        const detectedLanguage = useBrowserLanguage
          ? finalBrowserLanguage || defaultLanguage
          : defaultLanguage;

        const language = (IS_PRERENDER && prerenderLang) || detectedLanguage;
        const lang = (languageFromPath || langInCookie || language) as string;

        const newLocation = updateUrlLang(
          location as unknown as Location,
          lang,
          hiddenLanguageInUrl as string
        );
        navigate(newLocation, { replace: true });

        await SET_INITIAL_LANG_TRANSLATIONS({
          lang,
          cookieManagementEnabled,
          isLoadFallbackTranslations,
          platform
        });
      }
    })();
  }, [isSiteSettingsReady]);

  useSyncLangUrlStore();
};
