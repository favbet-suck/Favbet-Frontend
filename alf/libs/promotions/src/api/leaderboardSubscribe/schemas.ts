import { z } from 'zod';

export const LeaderboardSubscribeResponseSchema = z.object({
  status: z.enum(['success', 'error']),
  data: z.object({
    leaderboard: z.array(
      z.object({
        place: z.number(),
        userId: z.number(),
        points: z.number()
      })
    ),
    participant: z.boolean(),
    qualified: z.boolean(),
    qualificationProgress: z.object({
      bets: z.number().nullable(),
      qualificationBets: z.number().nullable(),
      potentialPoints: z.number().nullable()
    })
  })
});
