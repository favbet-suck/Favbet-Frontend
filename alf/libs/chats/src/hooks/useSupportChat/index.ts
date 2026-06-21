import { useContext, useEffect } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { useScript } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';

export const useSupportChat = (callback: () => void = () => {}) => {
  const { language: currentLanguage } = useI18n();
  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const { supportSettings = {} } = settings || {};
  const { supportChat = {} } = supportSettings;
  const { zE } = window;

  useEffect(() => {
    zE?.setLocale?.(currentLanguage);
  }, [zE, currentLanguage]);

  useScript(supportChat, callback);
};
