import { useContext, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router';
import { SiteSettingsContext } from '@namespace/cms';
import { getAvailableLanguageFromPath, useI18n } from '@namespace/i18n';
import { useOpenChat } from '../useOpenChat';

export const useAutoOpenSupport = (): void => {
  const { openChat } = useOpenChat();
  const [searchParams, setSearchParams] = useSearchParams();
  const { pathname } = useLocation();
  const { language } = useI18n();
  const [settings]: [{ siteConfig?: { languages?: [] } } | undefined] =
    useContext(SiteSettingsContext);
  const { siteConfig = {} } = settings || {};
  const { languages = [] } = siteConfig;

  useEffect(() => {
    const urlLang = getAvailableLanguageFromPath(pathname, languages);
    if (!urlLang) {
      return;
    }

    const shouldOpen = searchParams.get('showSupport')?.includes('true');
    if (!shouldOpen) {
      return;
    }

    openChat();

    const next = new URLSearchParams(searchParams);
    next.delete('showSupport');
    setSearchParams(next, { replace: true });
  }, [pathname, languages, openChat, searchParams, setSearchParams, language]);
};
