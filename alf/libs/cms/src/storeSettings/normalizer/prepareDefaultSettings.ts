import { REQUIRED_SITE_CONFIG_SETTINGS } from '../../constants';
import type { SiteSettings } from '../types';

// todo replace with zod schema
export const prepareDefaultSettings = (
  settings: SiteSettings
): SiteSettings => ({
  ...settings,
  siteConfig: {
    ...REQUIRED_SITE_CONFIG_SETTINGS,
    ...(settings?.siteConfig || {})
  }
});
