import { z } from 'zod';

export const GameServiceConfigSchema = z
  .object({
    serviceName: z.string().default(''),
    favoritesRequestEntityName: z.string().default(''),
    suggesterServiceEntityName: z.string().default(''),
    lobbyRouteName: z.string().default(''),
    defaultFeed: z.string().default(''),
    segmentedFeeds: z
      .array(
        z
          .object({
            feedName: z.string().default(''),
            userSegments: z.array(z.string().default('')).default([])
          })
          .default({})
      )
      .default([]),
    collectionFeed: z.string().default('')
  })
  .passthrough();
