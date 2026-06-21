import { z } from 'zod';

const ProvidersLiveDataConfigItemSchema = z
  .object({
    providersServiceIds: z.array(z.union([z.string(), z.number()])).default([]),
    providerPredefinedGames: z
      .array(z.union([z.string(), z.number()]))
      .default([]),
    intervalSeconds: z.number().default(60)
  })
  .passthrough()
  .default({});

export const ProviderIdToAdditionalParamsMapSchema = z
  .record(
    z.string(),
    z
      .object({
        isPragmaticInstantLiveData: z.boolean().default(false)
      })
      .passthrough()
      .default({})
  )
  .default({});

export const ProvidersLiveDataConfigSchema = z
  .object({
    casino: ProvidersLiveDataConfigItemSchema,
    casinoLive: ProvidersLiveDataConfigItemSchema,
    instantGames: ProvidersLiveDataConfigItemSchema,
    defaultCurrency: z.string().default(''),
    providerIdToAdditionalParamsMap: ProviderIdToAdditionalParamsMapSchema
  })
  .passthrough()
  .default({});
