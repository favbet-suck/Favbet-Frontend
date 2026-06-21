import { isEmpty } from 'lodash-es';
import { Logger } from 'pino';
import { getSiteSettings } from '@namespace/cms/src/api/getSiteSettings';
import type {
  SiteSettings,
  SiteSettingsRaw
} from '@namespace/cms/src/storeSettings';
import {
  mergePrepareNewSettings,
  normalizeSettings,
  parseRawSettings
} from '@namespace/cms/src/storeSettings/normalizer';
import { SiteSettingsSchema } from '@namespace/cms/src/storeSettings/schema';
import { validateSettingsSchema } from '@namespace/helpers';
import { RESPONSE_TYPES } from '../../constants';
import { FormFactorType } from '../../types/initialDeviceOptions';
import { getCachedItemFromCacheAsync } from '../../utils/cache';
import { getLogger, getRequestId } from '../../utils/httpContext';

interface SiteSettingsOptions {
  isSSR: boolean;
  headers: { 'X-Request-Id': string };
  logger: Logger;
}

interface LoadSiteSettingsParams {
  FALLBACK_SITE_SETTINGS: SiteSettingsRaw;
  pageType: FormFactorType;
}

export const loadSiteSettings = async ({
  FALLBACK_SITE_SETTINGS,
  pageType
}: LoadSiteSettingsParams): Promise<SiteSettings> => {
  const requestId = getRequestId();
  const logger = getLogger();

  const options: SiteSettingsOptions = {
    isSSR: true,
    headers: {
      'X-Request-Id': requestId
    },
    logger
  };

  try {
    let settings = null;
    const settingsFromCache = await getCachedItemFromCacheAsync({
      key: `/siteSettings`,
      load: async () => getSiteSettings(options)
    });
    settings = settingsFromCache?.data;

    if (isEmpty(settings)) {
      throw RESPONSE_TYPES.GET_RESOURCE_FROM_CMS_ERROR;
    }

    const parsedDefaultSettings = parseRawSettings(
      FALLBACK_SITE_SETTINGS,
      pageType
    );
    const newSettings = parseRawSettings(settings, pageType);
    const nextSettings = normalizeSettings(
      mergePrepareNewSettings(parsedDefaultSettings, newSettings)
    );

    const normalizedSettings = normalizeSettings(nextSettings);
    const validatedSettings = validateSettingsSchema(
      SiteSettingsSchema,
      normalizedSettings
    );
    if (!validatedSettings.success) {
      throw RESPONSE_TYPES.GET_RESOURCE_FROM_CMS_VALIDATE_ERROR;
    }
    global.ACTUAL_SITE_SETTINGS[pageType] = validatedSettings.data;

    return validatedSettings.data;
  } catch {
    throw RESPONSE_TYPES.GET_RESOURCE_FROM_CMS_ERROR;
  }
};
