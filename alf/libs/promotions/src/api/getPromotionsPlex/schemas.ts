import { z } from 'zod';

const ImagePerLanguageSchema = z.object({
  language: z.string().optional(),
  imageUrl: z.string().optional()
});

const SettingsPerCurrencySchema = z.object({
  currency: z.string().optional(),
  descriptionSnippetId: z.string().optional(),
  imagesPerLanguage: z.array(ImagePerLanguageSchema).optional()
});

const PromotionPageItemSchema = z.object({
  id: z.string().optional(),
  title: z.string().optional(),
  description: z.string().optional(),
  imageUrl: z.string().optional(),
  link: z.string().optional()
});

const MayBeInterestedInSchema = z.object({
  promoId: z.string().optional(),
  title: z.string().optional(),
  imageUrl: z.string().optional()
});

const LeaderboardPrizeSchema = z.object({
  position: z.number().optional(),
  reward: z.string().optional(),
  currency: z.string().optional(),
  amount: z.number().optional()
});

export const PromotionPlexSchema = z.object({
  promoId: z.string(),
  type: z.string(),
  triggerType: z.string(),
  actionLink: z.string(),
  title: z.string(),
  defaultDescription: z.string(),
  defaultImageLink: z.string(),
  defaultImageLinkDark: z.string(),
  imageLink: z.string(),
  imageLinkDark: z.string(),
  tournamentId: z.string(),
  bonusTemplateId: z.string(),
  showTakePart: z.boolean(),
  showLeaderboardAtLobby: z.boolean(),
  showTimerInsteadPeriod: z.boolean(),
  showDateWhenActive: z.boolean(),
  setSchedule: z.boolean(),
  isBonusRepeatable: z.boolean(),
  repeatEvery: z.number(),
  period: z.string(),
  system: z.string().optional(),
  daysOfWeek: z.array(z.string()),
  showFrom: z.string().datetime(),
  showTo: z.string().datetime(),
  periodStart: z.string().datetime(),
  periodEnd: z.string().datetime(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  tags: z.array(z.string()),
  promotionPageItems: z.array(PromotionPageItemSchema).optional(),
  mayBeInterestedIn: z.array(MayBeInterestedInSchema).optional(),
  userSegments: z.array(z.string()),
  leaderboardPrizes: z.array(LeaderboardPrizeSchema).optional(),
  settingsPerCurrency: z.array(SettingsPerCurrencySchema).optional(),
  defaultDescriptionSnippet: z.string(),
  frequency: z.string().optional().nullable(),
  frequencyDays: z.number().optional().nullable(),
  repetitionsTotal: z.string().optional().nullable(),
  limitPerPlayer: z.number().optional().nullable()
});

export const PromotionsPlexSchema = z.array(PromotionPlexSchema);
