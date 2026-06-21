import { Schema, ZodIssue } from 'zod';
import type { SiteSettingsFromSchema } from '@namespace/cms/src/storeSettings/types/siteSettings';

export const validateSiteSettings = (
  siteSettings: SiteSettingsFromSchema,
  customSchema: Schema
): ZodIssue[] => {
  const { success, error } = customSchema.safeParse(siteSettings);

  if (success) {
    return [];
  }
  return error.errors;
};
