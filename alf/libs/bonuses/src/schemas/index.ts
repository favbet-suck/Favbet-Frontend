import { z } from 'zod';

export const BonusStatesSchema = z
  .object({
    state: z.enum([
      'potential',
      'expired_potential',
      'proposed',
      'wagering',
      'expired_proposed',
      'expired_wagering_period',
      'spinning',
      'expired_spinning',
      'cancelled_by_manager',
      'cancelled_by_player',
      'completed'
    ]),
    snippetId: z.string(),
    id: z.string()
  })
  .passthrough();

export const BonusTemplatesStateSchema = z
  .object({
    bonusStatesDescriptions: z.array(BonusStatesSchema)
  })
  .passthrough();

export const BsDepositWithdrawBonusSchema = z
  .object({
    bonusId: z.number(),
    isSelectedDeposit: z.boolean()
  })
  .passthrough();

export const CrmWagerBonusSchema = z.object({
  bonusModelId: z.number().optional(),
  name: z.string(),
  count: z.number(),
  outputMaxTotal: z.number().nullable(),
  outputBetTotal: z.number().nullable(),
  currency: z.string(),
  lastUpdate: z.string(),
  type: z.string()
});

export const BsWagerBonusSchema = z.object({
  state: z.enum([
    'potential',
    'expired_potential',
    'proposed',
    'wagering',
    'expired_proposed',
    'expired_wagering_period',
    'spinning',
    'expired_spinning',
    'cancelled_by_manager',
    'cancelled_by_player',
    'completed'
  ]),
  campaignId: z.number(),
  bonusId: z.number(),
  campaignName: z.string(),
  contentTemplate: z.string(),
  campaignUserId: z.number(),
  wageredAmount: z.number().nullable(),
  amountForWager: z.number().nullable(),
  wageredPercent: z.number().nullable(),
  currency: z.string(),
  triggeredCurrency: z.string().nullable(),
  singleCurrency: z.string().nullable(),
  maxBonusAmount: z.number()
});

export const CrmFundsBonusSchema = z
  .object({
    status: z
      .enum([
        'potential',
        'expired_potential',
        'proposed',
        'wagering',
        'expired_proposed',
        'expired_wagering_period',
        'spinning',
        'expired_spinning',
        'cancelled_by_manager',
        'cancelled_by_player',
        'completed'
      ])
      .optional(),
    fullBonusType: z.literal('crm_funds').optional(),
    typeCheckingBonusType: z.literal('crm_funds'),
    bonusDescription: z.string().optional(),
    limitCalcPercent: z.string().optional().nullable(),
    bonusId: z.number(),
    bonusModelId: z.number(),
    bonusName: z.string(),
    isCashback: z.boolean(),
    imageUrl: z.string(),
    state: z.number(),
    stateDesc: z.string(),
    currency: z.string(),
    bonusSum: z.string().optional().nullable(),
    incomeSum: z.string(),
    outputBetTotal: z.number(),
    outputMaxTotal: z.number().nullable(),
    maxActivationTime: z.object({
      sec: z.number(),
      usec: z.number()
    }),
    acceptMode: z.number(),
    bonusMinSum: z.string().optional().nullable(),
    bonusMaxSum: z.string().optional().nullable(),
    incomeDepositMin: z.string().optional().nullable(),
    incomeDepositMax: z.string().optional().nullable(),
    outputBetType: z.number()
  })
  .passthrough();

export const CrmFreeSpinBonusSchema = z
  .object({
    fullBonusType: z.literal('crm_free_spins').optional(),
    typeCheckingBonusType: z.literal('crm_free_spins'),
    bonusDescription: z.string().optional(),
    freespinId: z.number(),
    bonusModelId: z.number(),
    remainCount: z.number(),
    freespinName: z.string(),
    state: z.number(),
    stateDesc: z.string(),
    currency: z.string().optional().nullable(),
    gameId: z.string(),
    gameName: z.string(),
    imageUrl: z.string().optional(),
    freespinCount: z.number(),
    freespinEndTime: z
      .object({
        sec: z.number(),
        usec: z.number()
      })
      .nullable()
      .optional(),
    incomeDepositMin: z.string().optional().nullable(),
    incomeDepositMax: z.string().optional().nullable(),
    expireTime: z.object({
      sec: z.number(),
      usec: z.number(),
      ms: z.number().optional().nullable()
    }),
    acceptMode: z.number(),
    outputBetTotal: z.number(),
    outputMaxTotal: z.string().optional().nullable(),
    maxActivationTime: z.object({
      sec: z.number(),
      usec: z.number()
    }),
    isGameManagement: z.boolean(),
    gameCode: z.number().optional().nullable(),
    serviceId: z.string().optional().nullable()
  })
  .passthrough();

export const CrmRiskFreeBonusSchema = z
  .object({
    betDateReceipt: z.string().nullable().optional(),
    fullBonusType: z.literal('crm_risk_free').optional(),
    typeCheckingBonusType: z.literal('crm_risk_free'),
    bonusDescription: z.string().optional(),
    bonusId: z.number(),
    bonusModelId: z.number(),
    bonusName: z.string(),
    state: z.number(),
    stateDesc: z.string(),
    currency: z.string(),
    expireTime: z.object({
      sec: z.number(),
      usec: z.number()
    }),
    acceptMode: z.number()
  })
  .passthrough();

export const BsBonusSchema = z.object({
  fullBonusType: z.enum(['bs_pwb', 'bs_pws']).optional(),
  typeCheckingBonusType: z.literal('bs'),
  campaignId: z.number(),
  bonusId: z.number(),
  campaignName: z.string(),
  status: z.enum([
    'potential',
    'expired_potential',
    'proposed',
    'wagering',
    'expired_proposed',
    'expired_wagering_period',
    'spinning',
    'expired_spinning',
    'cancelled_by_manager',
    'cancelled_by_player',
    'completed'
  ]),
  type: z.array(z.enum(['casino', 'sportsbook'])),
  sportsbookType: z.array(z.enum(['single', 'multiple', 'system'])).nullable(),
  wagerMultiplier: z.number().nullable(),
  wageredAmount: z.number().nullable(),
  amountForWager: z.number(),
  wageredPercent: z.number(),
  sportsbookMinOdd: z.number().nullable(),
  timeToActivate: z.number(),
  timeToWager: z.number(),
  activatedAt: z.string().nullable(),
  startedAt: z.string(),
  endedAt: z.string(),
  updatedAt: z.string().nullable(),
  bonusType: z.enum(['prewager', 'freespin']),
  bonusAmount: z.number().nullable(),
  bonusProposedDate: z.string(),
  maxBonusProfit: z.number(),
  multiplierMaxBonusProfit: z.number(),
  currency: z.object({
    currency: z.string(),
    casinoMinBetAmount: z.number().nullable(),
    casinoMaxBetAmount: z.number().nullable(),
    sportsbookMinBetAmount: z.number().nullable(),
    sportsbookMaxBetAmount: z.number().nullable()
  }),
  contentTemplate: z.string(),
  activationExpiredAtTimestamp: z.number().nullable(),
  wageringExpiredAtTimestamp: z.number().nullable(),
  triggerSettings: z
    .object({
      currencies: z.array(
        z.object({
          currency: z.string(),
          maxDeposit: z.number(),
          minDeposit: z.number()
        })
      ),
      bonusAmountType: z.enum(['percent', 'fixed']).nullable(),
      percentOfDeposit: z.number().nullable()
    })
    .nullable(),
  isSelectedDeposit: z.boolean(),
  providerId: z.number().nullable(),
  gameId: z.number().nullable().optional(),
  gameName: z.string().nullable().optional(),
  freeSpinCount: z.number().nullable(),
  triggerType: z.enum(['deposit', 'registration_deposit', 'manual']).optional(),
  triggeredCurrency: z.string().nullable().optional(),
  singleCurrency: z.string().nullable().optional(),
  maxBonusAmount: z.number()
});

export const BonusTemplateSchema = z.object({
  btId: z.number(),
  url: z.string()
});

export const BonusTemplatesImagesSchema = z.object({
  baseUrl: z.string(),
  defaultBonusImage: z.string(),
  pwbDefaultBonusImage: z.string(),
  pwsDefaultBonusImage: z.string(),
  rfbDefaultBonusImage: z.string(),
  fsDefaultBonusImage: z.string(),
  rmDefaultBonusImage: z.string(),
  crmTemplates: z.array(BonusTemplateSchema),
  bsTemplates: z.array(BonusTemplateSchema)
});
