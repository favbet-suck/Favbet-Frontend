import { z } from 'zod';
import { AmplitudeSchema } from './amplitude';
import { GameServiceConfigSchema } from './gameService';
import { OtherSettingsSchema } from './otherSettings';
import { PlatformSettingsSchema } from './platformSettings';

/**
 * Scheme for SiteSettings.
 *
 * This scheme is designed for site settings and does not allow any required fields.
 * All fields are either optional or come with default values.
 */

// common schema parts between input/output schema
export const BaseSiteSettingsSchema = z.object({
  amplitude: AmplitudeSchema,
  gamesServices: z.array(GameServiceConfigSchema.default({})).default([]),
  otherSettings: OtherSettingsSchema,
  isSiteSettingsLoaded: z.boolean().optional()
}); // TODO: full schema

// full output schema NB: DO NOT add anything here, add missing parts to BaseSiteSettingsSchema (refer to types/siteSettings.ts for structure)
export const SiteSettingsSchema = BaseSiteSettingsSchema.merge(
  PlatformSettingsSchema
)
  .extend({
    componentsMobile: PlatformSettingsSchema.shape.components,
    footerMobile: PlatformSettingsSchema.shape.footer,
    userSegments: z.array(z.record(z.string(), z.any())).default([]) // TODO: full schema + replace type INormalizedSegment
  })
  .passthrough()
  .default({});
