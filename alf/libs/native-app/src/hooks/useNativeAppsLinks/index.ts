import { useContext, useEffect } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
// todo rewrite
import { useI18n } from '@namespace/i18n';
import { useUserSettings, useUserStore } from '@namespace/user/src/store';
import { IS_WIDGET } from '@namespace/widget';
import { nativeAppActions } from '../../store/actions';
import getIosLink from '../../utils/getIosLink';

const { SET_ANDROID_LINK, SET_IOS_LINK } = nativeAppActions;

interface SiteSettingsType {
  siteConfig: {
    iosLink: string;
    androidLink: string;
  };
}
type SiteSettingsContextType = [SiteSettingsType];

export const useNativeAppsLinks = () => {
  const [settings] = useContext(SiteSettingsContext) as SiteSettingsContextType;
  const {
    siteConfig: { iosLink: iosSettingsLink, androidLink: androidSettingsLink }
  } = settings;

  const { language } = useI18n();

  const { deviceFormFactor } = useDeviceStore();

  const countryId = useUserStore('countryId');
  const { bTag = {} } = useUserSettings(['bTag']);
  const {
    affiliateId = '141',
    creativeId = '835',
    trackerId = '524',
    zoneId = 'ios_organic'
  } = bTag;

  useEffect(() => {
    if (!IS_WIDGET) {
      if (iosSettingsLink) {
        const affQueryParams = {
          af_sub1: trackerId,
          af_sub2: creativeId,
          af_sub3: zoneId,
          af_sub4: affiliateId,
          af_click_lookback: '7d'
        };
        const iosLink = getIosLink(iosSettingsLink, affQueryParams);
        if (iosLink) {
          SET_IOS_LINK(iosLink);
        }
      }

      if (androidSettingsLink) {
        SET_ANDROID_LINK(androidSettingsLink);
      }
    }
  }, [
    affiliateId,
    creativeId,
    trackerId,
    zoneId,
    countryId,
    language,
    deviceFormFactor,
    iosSettingsLink,
    androidSettingsLink
  ]);
};
