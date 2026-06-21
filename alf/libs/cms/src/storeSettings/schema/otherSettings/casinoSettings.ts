import { z } from 'zod';
import { GameServiceConfigSchema } from '../gameService';

export const CasinoConfigSchema = GameServiceConfigSchema.extend({
  pageGeneralRouteName: z.string().default(''),
  newRelicLogActions: z
    .object({
      GAME_CLICK: z.string().default(''),
      VIEW_ALL: z.string().default('')
    })
    .default({}),
  isOnlyVerifiedCanPlay: z.boolean().default(false)
})
  .passthrough()
  .default({});

export const CasinoSettingsSchema = z
  .object({
    casino: CasinoConfigSchema,
    casinoLive: CasinoConfigSchema,
    instantGames: CasinoConfigSchema
  })
  .passthrough()
  .default({});
