import { SiteSettingsRaw } from '@namespace/cms/src/storeSettings';
import { getActualSiteSettings } from '../../../utils/getActualSiteSettings';
import { logger } from '../../../utils/logger';

export const loadInitialSiteSettings = async (
  FALLBACK_SITE_SETTINGS: SiteSettingsRaw
): Promise<void> => {
  try {
    logger.info('Loading initial site settings...');

    // Load desktop settings
    await getActualSiteSettings({
      pageType: 'desktop',
      FALLBACK_SITE_SETTINGS
    });

    // Load mobile settings
    await getActualSiteSettings({
      pageType: 'mobile',
      FALLBACK_SITE_SETTINGS
    });

    logger.info('Initial site settings loaded successfully');
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';
    logger.error(`Failed to load initial site settings: ${errorMessage}`);
    throw error;
  }
};
