import { z } from 'zod';
import { AmplitudeSchema } from '../amplitude';
import { CasinoSettingsSchema } from './casinoSettings';
import { ProvidersLiveDataConfigSchema } from './providersLiveDataConfig';

export const OtherSettingsSchema = z
  .object({
    amplitude: AmplitudeSchema,
    providersLiveDataConfig: ProvidersLiveDataConfigSchema,
    casinoSettings: CasinoSettingsSchema,
    gameImageAnimationDurationSeconds: z.number().default(5),
    prerender: z
      .object({
        isLazyLoadedDisabled: z.boolean().default(false)
      })
      .default({}),
    groups: z.record(z.array(z.string())).default({}),
    isGamesWagerInfoEnabled: z.boolean().default(false),
    casinoIframeAllowProviders: z.record(z.string()).default({}),
    casinoProvidersWithSleepModeBlocked: z.array(z.string()).default([]),
    isGoBackInhanced: z.boolean().default(false),
    webimGuestMode: z.boolean().default(false),
    casinoProvidersWithBackToLobbyOnly: z.array(z.string()).default([]),
    pathsAliases: z.record(z.string()).default({}),
    isLoadFallbackTranslations: z.boolean().optional(),
    responsibleGamblingErrorCodeLinkToMap: z.record(z.string()).default({}),
    casinoDynamicCategoriesIds: z
      .object({
        wagerSlots: z.string().default(''),
        liveRtp: z.string().default('')
      })
      .default({}),
    smarticoWidgetSettings: z
      .object({
        smarticoLink: z.string().default(''),
        isSmarticoEnabled: z.boolean().default(false),
        isShowSmarticoPushPermissions: z.boolean().default(false),
        isSmarticoEnabledForTesters: z.boolean().default(false),
        isSmarticoEnabledUnderLocalStorageFlag: z.boolean().default(false),
        smarticoLabelKey: z.string().default(''),
        smarticoBrandKey: z.string().default(''),
        themes: z
          .object({
            light: z.string().default(''),
            dark: z.string().default(''),
            light_test: z.string().default(''),
            dark_test: z.string().default('')
          })
          .default({})
      })
      .optional(),
    smarticoDeepLinks: z.record(z.string()).optional(),
    pragmaticData: z
      .object({
        defaultCurrency: z.string().default('UAH'),
        casinoId: z.string().default(''),
        pragmaticWSUrl: z.string().default(''),
        pragmaticScriptSrc: z.string().default(''),
        pragmaticProviderId: z.string().default(''),
        isPragmaticEnabled: z.boolean().default(false),
        pragmaticCasinoProviderId: z.string().optional(),
        pragmaticInstantData: z
          .array(
            z
              .object({
                launchGameId: z.string().default(''),
                pragmaticGameID: z.string().default('')
              })
              .optional()
          )
          .optional()
      })
      .optional()
  })
  .passthrough()
  .default({});
