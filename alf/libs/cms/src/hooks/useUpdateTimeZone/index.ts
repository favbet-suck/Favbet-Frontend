import { useEffect } from 'react';
import { COOKIES_KEYS, getCookie } from '@namespace/helpers';
import { i18nActions, useI18nStore } from '@namespace/i18n/src/store';
import { useSettingsStore, useSiteConfig } from '../../storeSettings';

const { CHANGE_TIMEZONE } = i18nActions;

export const useUpdateTimeZone = () => {
  const isSiteSettingsLoaded = useSettingsStore('isSiteSettingsLoaded');
  const timeZoneCookie = getCookie<string>(COOKIES_KEYS.TZ);
  const timezone = useI18nStore('timezone');
  const siteConfig = useSiteConfig();

  useEffect(() => {
    if (isSiteSettingsLoaded) {
      const newTimeZone = timeZoneCookie || siteConfig.timeZone;
      if (newTimeZone && newTimeZone !== timezone) {
        CHANGE_TIMEZONE(timeZoneCookie || siteConfig.timeZone);
      }
    }
  }, [isSiteSettingsLoaded, siteConfig.timeZone, timeZoneCookie, timezone]);
};
