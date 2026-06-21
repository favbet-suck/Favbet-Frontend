import { isEmpty } from 'ramda';
import { asyncAttempt } from '@namespace/helpers';
import { getSiteSettings } from '../../api/getSiteSettings';
import { getSiteSettingsPlex } from '../../api/getSiteSettingsPlex';
import type { SiteSettingsRaw } from '../../storeSettings/types';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'siteSettings'
);

export const loadSiteSettings = async ({
  platform,
  lang
}: {
  platform?: string;
  lang?: string;
}): Promise<SiteSettingsRaw | null> => {
  if (import.meta.env.REACT_APP_IS_CMS_DISABLED) {
    return null;
  }

  const [error, settings] = await asyncAttempt(
    isUsePlex ? () => getSiteSettingsPlex({ platform, lang }) : getSiteSettings
  );

  if (error || !settings || isEmpty(settings)) {
    return null;
  }

  return settings;
};
