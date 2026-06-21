import { useEffect, useRef } from 'react';
import { useDeviceStore, useGetPlatform } from '@namespace/device';
import { settingsActions, useSettingsStore } from '../../storeSettings';
import type { SiteSettingsRaw } from '../../storeSettings/types';
import { loadSiteSettings } from '../../utils/loadSiteSettings';

const { SET_SETTINGS } = settingsActions;

export const useGetSiteSettings = (
  fallbackSettings: SiteSettingsRaw,
  isDevEnvironment: boolean
) => {
  const { pageType } = useDeviceStore();
  const isMounted = useRef(false);
  const platform = useGetPlatform();
  const isSiteSettingsLoaded = useSettingsStore('isSiteSettingsLoaded');

  useEffect(() => {
    // do not load site settings initially if it came from SSR
    if (isSiteSettingsLoaded) {
      return;
    }

    (async () => {
      const siteSettings = await loadSiteSettings({
        platform: platform === 'desktop' ? 'desktop' : 'mobile',
        lang: 'en' // lang will be updated when the CMS starts returning actual content by language
      });

      SET_SETTINGS({
        fallbackSettings,
        pageType,
        settings: siteSettings,
        isDevEnvironment
      });
    })();
  }, [
    fallbackSettings,
    isDevEnvironment,
    isSiteSettingsLoaded,
    pageType,
    platform
  ]);

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }

    (async () => {
      const siteSettings = await loadSiteSettings({
        platform: platform === 'desktop' ? 'desktop' : 'mobile',
        lang: 'en' // lang will be updated when the CMS starts returning actual content by language
      });

      SET_SETTINGS({
        fallbackSettings,
        pageType,
        settings: siteSettings,
        isDevEnvironment
      });
    })();
  }, [pageType, fallbackSettings, isDevEnvironment, platform]);

  return isSiteSettingsLoaded;
};
