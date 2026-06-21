import { omit } from 'ramda';
import { FORM_FACTORS_MAP } from '@namespace/device';
import type { FormFactor } from '@namespace/device/src/types';
import { normalizeSegments } from '@namespace/helpers';
import type { SiteSettings, SiteSettingsRaw } from '../types';

export const parseRawSettings = (
  settings: SiteSettingsRaw,
  pageType: FormFactor
): SiteSettings => {
  const deviceConfig = settings[pageType];
  const parsedSettings = omit(
    [
      FORM_FACTORS_MAP.DESKTOP,
      FORM_FACTORS_MAP.TABLET,
      FORM_FACTORS_MAP.MOBILE
    ],
    settings
  );

  return {
    ...parsedSettings,
    ...deviceConfig,
    componentsMobile: settings?.mobile?.components,
    footerMobile: settings?.mobile?.footer,
    userSegments: normalizeSegments(settings.userSegments)
  };
};
