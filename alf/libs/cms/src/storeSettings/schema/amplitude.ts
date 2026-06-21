import { z } from 'zod';

const AmplitudeWhitelistActionSchema = z
  .object({
    guest: z.boolean().default(false),
    event: z.string().default('')
  })
  .passthrough()
  .default({});

export const AmplitudeSchema = z
  .object({
    apiKey: z.string().default(''),
    web: z
      .object({
        whitelist: z.array(AmplitudeWhitelistActionSchema).default([]),
        enabled: z.boolean().default(false),
        enableUserProperties: z.boolean().default(false),
        enableSessionReplay: z.boolean().default(false),
        defaultEvents: z
          .object({
            attribution: z.boolean().default(false),
            pageViews: z.boolean().default(false),
            sessions: z.boolean().default(false),
            formInteractions: z.boolean().default(false),
            fileDownloads: z.boolean().default(false),
            elementInteractions: z.boolean().default(false)
          })
          .passthrough()
          .default({})
      })
      .passthrough()
      .default({})
  })
  .passthrough()
  .default({});
