import type {
  SiteSettings,
  SiteSettingsRaw
} from '@namespace/cms/src/storeSettings';
import { loadSiteSettings } from '../../requests/loadSiteSettings';
import { FormFactorType } from '../../types/initialDeviceOptions';
import { getCachedItemFromCache } from '../cache';

interface GetActualSiteSettingsParams {
  pageType: FormFactorType;
  FALLBACK_SITE_SETTINGS: SiteSettingsRaw;
}

export const getActualSiteSettings = async ({
  pageType,
  FALLBACK_SITE_SETTINGS
}: GetActualSiteSettingsParams): Promise<SiteSettings | null> => {
  let actualSiteSettings = global.ACTUAL_SITE_SETTINGS?.[pageType] || null;

  if (!actualSiteSettings) {
    const load = async () =>
      loadSiteSettings({
        FALLBACK_SITE_SETTINGS,
        pageType
      });

    const { data: siteSettings } = await getCachedItemFromCache({
      key: `/siteSettings/${pageType}`,
      load,
      requestUrl: `/siteSettings/${pageType}`
    });

    if (siteSettings) {
      global.ACTUAL_SITE_SETTINGS[pageType] = siteSettings;
    }
    actualSiteSettings = siteSettings;
  }

  return actualSiteSettings;
};
