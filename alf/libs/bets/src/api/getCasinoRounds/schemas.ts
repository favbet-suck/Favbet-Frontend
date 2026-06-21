import { z } from 'zod';

const casinoRoundsBetSchema = z.object({
  internalRoundId: z.string(),
  walletType: z.string(),
  createdAt: z.string(),
  status: z.string(),
  walletCurrency: z.string(),
  walletTotalBet: z.string(),
  walletWins: z.array(z.string()).default([]),
  walletFreeSpinWins: z.array(z.string()).default([]),
  walletJackpotWins: z.array(z.string()).default([]),
  walletTournamentWins: z.array(z.string()).default([]),
  walletRefunds: z.array(z.string()).default([]),
  providerCurrency: z.string(),
  providerTotalBet: z.string(),
  providerWins: z.array(z.string()).default([]),
  providerFreeSpinWins: z.array(z.string()).default([]),
  providerJackpotWins: z.array(z.string()).default([]),
  providerTournamentWins: z.array(z.string()).default([]),
  providerRefunds: z.array(z.string()).default([])
});

const casinoRoundsItemSchema = z.object({
  providerId: z.number(),
  internalGameId: z.number(),
  date: z.string(),
  hasMore: z.boolean(),
  bets: z.array(casinoRoundsBetSchema).default([])
});

export const casinoRoundsSchema = z.object({
  items: z.array(casinoRoundsItemSchema).default([]),
  meta: z
    .object({
      pageSize: z.number(),
      pageCount: z.number(),
      pageNumber: z.number(),
      totalCount: z.number()
    })
    .optional()
});
