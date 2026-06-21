import { z } from 'zod';
import { CmsComponentSchema } from './cmsComponentSchema';

export const PlatformSettingsSchema = z.object({
  components: z.record(z.string(), CmsComponentSchema).default({}),
  footer: z
    .object({
      components: z.array(z.array(z.string())).default([[]])
    })
    .default({}),
  header: z
    .object({
      guestMode: z.array(z.array(z.string())).default([[]]),
      userMode: z.array(z.array(z.string())).default([[]])
    })
    .default({})
});
