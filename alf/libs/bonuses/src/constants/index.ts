import { DateTime, Duration } from 'luxon';
import apiRoutes from '../api/apiRoutes';
import {
  BonusSystemStateKeys,
  DoubleNormalizedBsBonusType,
  MacrosFieldsType
} from '../types';

export const TAB_BONUSES = 'bonus' as const;
export const TAB_CASINO = 'casino' as const;
export const TAB_RISKFREE = 'riskfree' as const;

export const bonusTab = {
  bonus: TAB_BONUSES,
  casino: TAB_CASINO,
  riskFree: TAB_RISKFREE
};

export const acceptRoutsMap = {
  [bonusTab.riskFree]: apiRoutes.crmAcceptRiskfree,
  [bonusTab.casino]: apiRoutes.crmAcceptFreespin,
  [bonusTab.bonus]: apiRoutes.crmAcceptBonus
};

export const detailsRoutsMap = {
  [bonusTab.riskFree]: apiRoutes.getRiskFreeBonusDetails,
  [bonusTab.casino]: apiRoutes.getFreespinBonusDetails,
  [bonusTab.bonus]: apiRoutes.getFundsBonusDetails
};

export const freeSpinStates = {
  FREESPIN_POTENCIAL: 5,
  FREESPIN_PROPOSED: 10,
  FREESPIN_WAGERING: 100,
  FREESPIN_ACTVATED: 0,
  FREESPIN_ACCEPT_REQUEST: -1,
  FREESPIN_RELEASED: 1,
  FREESPIN_INCOME_NOT_ACHIEVED: 6,
  FREESPIN_EXPIRED: 2,
  FREESPIN_USED: 7
};

export const progressBarStates = {
  ACTIVE: 'active',
  DISABLED: 'disabled',
  NOT_ACTIVE: 'notActive',
  EXPIRED: 'expired',
  COMPLETED: 'completed'
};

export const PROGRESS_BAR_STATES_COLORS = {
  [progressBarStates.ACTIVE]: 'accent_color_3',
  [progressBarStates.DISABLED]: 'accent_color_3',
  [progressBarStates.NOT_ACTIVE]: 'accent_color_3',
  [progressBarStates.EXPIRED]: 'bg_color_5',
  [progressBarStates.COMPLETED]: 'accent_color_1'
};

export const freeSpinStatesMap = {
  all: [
    freeSpinStates.FREESPIN_POTENCIAL,
    freeSpinStates.FREESPIN_PROPOSED,
    freeSpinStates.FREESPIN_WAGERING,
    freeSpinStates.FREESPIN_ACTVATED,
    freeSpinStates.FREESPIN_ACCEPT_REQUEST,
    freeSpinStates.FREESPIN_RELEASED
  ],
  history: [freeSpinStates.FREESPIN_EXPIRED, freeSpinStates.FREESPIN_USED]
};

export const freeSpinAggregatedStatusesMap = {
  [freeSpinStates.FREESPIN_POTENCIAL]: 'new',
  [freeSpinStates.FREESPIN_PROPOSED]: 'inProgress',
  [freeSpinStates.FREESPIN_WAGERING]: 'inProgress',
  [freeSpinStates.FREESPIN_ACTVATED]: 'available',
  [freeSpinStates.FREESPIN_ACCEPT_REQUEST]: 'available',
  [freeSpinStates.FREESPIN_RELEASED]: 'available',
  [freeSpinStates.FREESPIN_INCOME_NOT_ACHIEVED]: 'expired',
  [freeSpinStates.FREESPIN_EXPIRED]: 'expired',
  [freeSpinStates.FREESPIN_USED]: 'completed'
};

export const riskFreeStates = {
  ERF_STATE_AVAILABLE: 1,
  ERF_STATE_ACTIVE: 4,
  ERF_STATE_COMPLETED: 5,
  ERF_STATE_EXPIRED_TIME_ACTIVATION: 8,
  ERF_STATE_EXPIRED_TIME_USAGE: 9,
  ERF_STATE_ACTIVATION_REQUEST: 3,
  ERF_STATE_COMPLETED_2: 10
};

export const riskFreeStatesMap = {
  all: [
    riskFreeStates.ERF_STATE_AVAILABLE,
    riskFreeStates.ERF_STATE_ACTIVE,
    riskFreeStates.ERF_STATE_ACTIVATION_REQUEST
  ],
  history: [
    riskFreeStates.ERF_STATE_COMPLETED,
    riskFreeStates.ERF_STATE_EXPIRED_TIME_ACTIVATION,
    riskFreeStates.ERF_STATE_EXPIRED_TIME_USAGE,
    riskFreeStates.ERF_STATE_COMPLETED_2
  ]
};

export const riskFreeAggregatedStatusesMap = {
  [riskFreeStates.ERF_STATE_AVAILABLE]: 'available',
  [riskFreeStates.ERF_STATE_ACTIVATION_REQUEST]: 'available',
  [riskFreeStates.ERF_STATE_ACTIVE]: 'available',
  [riskFreeStates.ERF_STATE_COMPLETED]: 'completed',
  [riskFreeStates.ERF_STATE_COMPLETED_2]: 'completed',
  [riskFreeStates.ERF_STATE_EXPIRED_TIME_ACTIVATION]: 'expired',
  [riskFreeStates.ERF_STATE_EXPIRED_TIME_USAGE]: 'expired'
};

export const acceptModeType = {
  WAGER: [10, 11],
  ACCEPT: [1, 2]
};

export const MAX_ACTIVATION_CHECK_ATTEMPT = 2;
export const ACTIVATION_CHECK_DELAY = 3000;

export const fundsStates = {
  BONUS_POTENCIAL: 0,
  BONUS_PROPOSED: 1,
  BONUS_WAGERING: 100,
  BONUS_ACTVATED: 2,
  BONUS_RELEASED: 3,
  BONUS_INCOME_NOT_ACHIEVED: 8,
  BONUS_OUTPUT_NOT_ACHIEVED: 9,
  BONUS_WASNOT_ACTIVATED: 10,
  PROPOSED_ACCEPT_REQUEST_BY_GAMER: -1 // unknown state (available only in bonus details)
};

export const fundsStatesMap = {
  all: [
    fundsStates.BONUS_POTENCIAL,
    fundsStates.BONUS_PROPOSED,
    fundsStates.BONUS_WAGERING,
    fundsStates.BONUS_ACTVATED
  ],
  history: [
    fundsStates.BONUS_RELEASED,
    fundsStates.BONUS_INCOME_NOT_ACHIEVED,
    fundsStates.BONUS_OUTPUT_NOT_ACHIEVED,
    fundsStates.BONUS_WASNOT_ACTIVATED
  ]
};

export const bonusSystemStates: Record<string, BonusSystemStateKeys> = {
  POTENTIAL: 'potential',
  PROPOSED: 'proposed',
  WAGERING: 'wagering',
  SPINNING: 'spinning',
  EXPIRED_PROPOSED: 'expired_proposed',
  EXPIRED_POTENTIAL: 'expired_potential',
  EXPIRED_SPINNING: 'expired_spinning',
  EXPIRED_WAGERING_PERIOD: 'expired_wagering_period',
  CANCELED_BY_PLAYER: 'cancelled_by_player',
  CANCELED_BY_MANAGER: 'cancelled_by_manager',
  COMPLETED: 'completed'
};

export const PREWAGER_BONUS_TYPE = 'prewager' as const;
export const PWS_BONUS_TYPE = 'freespin' as const;

export const fundsBonusAmountType = {
  FIXED: 'fixed',
  PERCENT: 'percent'
};

export const BONUS_STATUSES = {
  EXPIRED: 'expired',
  COMPLETED: 'completed',
  CANCELED: 'canceled',
  COMPLETED_BS: 'completedBS'
};

export const bsBonusesAggregatedStatusesMap = {
  [bonusSystemStates.PROPOSED]: 'offer',
  [bonusSystemStates.POTENTIAL]: 'new',
  [bonusSystemStates.WAGERING]: 'inProgress',
  [bonusSystemStates.SPINNING]: 'spinning',
  [bonusSystemStates.COMPLETED]: BONUS_STATUSES.COMPLETED_BS,
  [bonusSystemStates.EXPIRED_PROPOSED]: BONUS_STATUSES.EXPIRED,
  [bonusSystemStates.EXPIRED_POTENTIAL]: BONUS_STATUSES.EXPIRED,
  [bonusSystemStates.EXPIRED_SPINNING]: BONUS_STATUSES.EXPIRED,
  [bonusSystemStates.EXPIRED_WAGERING_PERIOD]: BONUS_STATUSES.EXPIRED,
  [bonusSystemStates.CANCELED_BY_PLAYER]: BONUS_STATUSES.CANCELED
};

export const fundsAggregatedStatusesMap = {
  [fundsStates.BONUS_POTENCIAL]: 'new',
  [fundsStates.BONUS_PROPOSED]: 'inProgress',
  [fundsStates.BONUS_WAGERING]: 'inProgress',
  [fundsStates.BONUS_ACTVATED]: 'available',
  [fundsStates.BONUS_RELEASED]: BONUS_STATUSES.COMPLETED,
  [fundsStates.BONUS_INCOME_NOT_ACHIEVED]: BONUS_STATUSES.EXPIRED,
  [fundsStates.BONUS_OUTPUT_NOT_ACHIEVED]: BONUS_STATUSES.EXPIRED,
  [fundsStates.BONUS_WASNOT_ACTIVATED]: BONUS_STATUSES.EXPIRED,

  // will be deleted here when all partners will have separate bs and funds bonuses (for example casinoua)
  // need to use const bsBonusesAggregatedStatusesMap instead
  [bonusSystemStates.PROPOSED]: 'offer',
  [bonusSystemStates.POTENTIAL]: 'new',
  [bonusSystemStates.WAGERING]: 'inProgress',
  [bonusSystemStates.SPINNING]: 'spinning',
  [bonusSystemStates.COMPLETED]: BONUS_STATUSES.COMPLETED_BS,
  [bonusSystemStates.EXPIRED_PROPOSED]: BONUS_STATUSES.EXPIRED,
  [bonusSystemStates.EXPIRED_POTENTIAL]: BONUS_STATUSES.EXPIRED,
  [bonusSystemStates.EXPIRED_SPINNING]: BONUS_STATUSES.EXPIRED,
  [bonusSystemStates.EXPIRED_WAGERING_PERIOD]: BONUS_STATUSES.EXPIRED,
  [bonusSystemStates.CANCELED_BY_PLAYER]: BONUS_STATUSES.CANCELED
};

export const jackpotWinsStates = {
  AVAILABLE: 'available',
  ACCEPTED: 'accepted',
  EXPIRED: 'expired'
};

export const jackpotWinsAggregatedStatusesMap = {
  [jackpotWinsStates.AVAILABLE]: 'available',
  [jackpotWinsStates.ACCEPTED]: 'accepted',
  [jackpotWinsStates.EXPIRED]: 'expired'
};

export const ACCOUNTING_BONUS_TYPES = {
  ALL: 'All',
  REAL_MONEY: 'RealMoney',
  FREE_SPIN: 'FreeSpin',
  RISK_FREE: 'RiskFree'
};
export const OTHER_BONUS_TYPES = {
  JACKPOT_WINS: 'JackpotWins',
  ACCOUNTING_AND_OTHER_BONUSES: 'AccountingAndOtherBonuses',
  ALL_TYPES_BONUSES: 'AllTypesBonuses',
  ALL_TYPES_BONUSES_AND_JACKPOTS: 'AllTypesBonusesAndJackpots'
};

export const BONUS_SYSTEM_BONUS_TYPE = 'BonusSystem';

export const BONUS_STATE_TYPES = {
  [ACCOUNTING_BONUS_TYPES.REAL_MONEY]: 'bonusCount',
  [ACCOUNTING_BONUS_TYPES.FREE_SPIN]: 'freeSpinCount',
  [ACCOUNTING_BONUS_TYPES.RISK_FREE]: 'riskFreeCount',
  [ACCOUNTING_BONUS_TYPES.ALL]: 'bonusesCount',
  [BONUS_SYSTEM_BONUS_TYPE]: 'bonusSystemCount',
  [OTHER_BONUS_TYPES.JACKPOT_WINS]: 'jackpotWinsCount',
  [OTHER_BONUS_TYPES.ACCOUNTING_AND_OTHER_BONUSES]:
    'accountingAndOtherBonusesCount',
  [OTHER_BONUS_TYPES.ALL_TYPES_BONUSES_AND_JACKPOTS]:
    'allTypesBonusesAndJackpotsCount',
  [OTHER_BONUS_TYPES.ALL_TYPES_BONUSES]: 'allTypesBonusesCount'
};

export const NEW_BONUSES_FILTER = 'UserActionRequired';

export const BETS_TYPE_CODES = {
  BET_TYPE_CODE_SINGLE: 1,
  BET_TYPE_CODE_MULTIPLE: 2,
  BET_TYPE_CODE_SYSTEM: 4,
  BET_TYPE_CODE_SPIN: 8,
  BET_TYPE_CODE_RETURN: 16,
  BET_TYPE_CODE_CASH_OUT: 32
};

export const BETS_TYPE_CODES_SPORTS = [1, 2, 4, 16, 32];

export const BONUS_CONTENT_MACRO_TO_API_MAP: Record<
  keyof MacrosFieldsType,
  string
> = {
  start_date: 'startedAt',
  end_date: 'endedAt',
  bonus_type: 'bonusType',
  multiplier_wager: 'wagerMultiplier',
  amount_for_wager: 'amountForWager',
  multiplier_max_bonus_profit: 'multiplierMaxBonusProfit',
  max_bonus_profit: 'maxBonusProfit',
  bonus_proposed_date: 'bonusProposedDate',
  wagering_start_date: 'activatedAt',
  bonus_amount: 'bonusAmount',
  currency: 'currencyData.formattedCurrency',
  time_to_activate: 'timeToActivate',
  time_to_wager: 'timeToWager',
  service: 'type',
  minimum_casino_bet_amount: 'currencyData.casinoMinBetAmount',
  maximum_casino_bet_amount: 'currencyData.casinoMaxBetAmount',
  minimum_sport_bet_amount: 'currencyData.sportsbookMinBetAmount',
  maximum_sport_bet_amount: 'currencyData.sportsbookMaxBetAmount',
  sportsbook_bet_type: 'sportsbookType',
  bet_min_odd: 'sportsbookMinOdd',
  bonus_amount_type: 'triggerSettings.bonusAmountType',
  bonus_amount_fixed: 'bonusAmount',
  percentage_deposit_values: 'triggerSettings.percentOfDeposit',
  min_deposit: 'triggerSettings.currency.minDeposit',
  max_deposit: 'triggerSettings.currency.maxDeposit',
  game_name: 'gameName',
  free_spin_count: 'freeSpinCount',
  max_bonus_amount: 'maxBonusAmount',
  provider_name: 'providerName'
};

const BONUS_DATE_FORMAT = (src: DateTime) =>
  src.toFormat('dd.MM.yyyy HH:mm:ss');

const BONUS_DURATION_FORMAT = (src: Duration) => src.toFormat('dd:hh:mm:ss');

export const BONUS_CONTENT_MACRO_FORMATS: {
  [K in
    | 'start_date'
    | 'end_date'
    | 'bonus_proposed_date'
    | 'wagering_start_date']: (src: DateTime) => string;
} & {
  [K in 'time_to_activate' | 'time_to_wager']: (src: Duration) => string;
} & {
  [K in 'service' | 'sportsbook_bet_type']: (src: string[]) => string;
} = {
  start_date: BONUS_DATE_FORMAT,
  end_date: BONUS_DATE_FORMAT,
  bonus_proposed_date: BONUS_DATE_FORMAT,
  wagering_start_date: BONUS_DATE_FORMAT,
  time_to_activate: BONUS_DURATION_FORMAT,
  time_to_wager: BONUS_DURATION_FORMAT,
  service: (src: string[] = []) => src.join('+'),
  sportsbook_bet_type: (src: string[] = []) => src.join(', ')
};

export const BS_API_BONUS_PARTIAL_SCHEMA: Partial<
  Record<keyof DoubleNormalizedBsBonusType, 'datetime' | 'duration'>
> = {
  startedAt: 'datetime',
  endedAt: 'datetime',
  activatedAt: 'datetime',
  updatedAt: 'datetime',
  bonusProposedDate: 'datetime',

  timeToActivate: 'duration',
  timeToWager: 'duration'
};

export const BS_BONUSES_NOTIFICATION_TYPES = {
  WAGERED: 'preWagerBonusWagered',
  PROPOSED: 'preWagerBonusProposed',
  CREDITED_TO_WALLET: 'bonusSystemCreditedToBonusWallet'
} as const;

export const BONUS_SLIDER_BONUS_TYPES = {
  DEFAULT: 'default',
  FREE_SPIN: 'freespin',
  FUNDS: 'funds',
  BONUS_SYSTEM: 'bonussystem',
  CASHBACK: 'cashback'
};

export const BONUSES_COUNT_TO_LOAD =
  import.meta.env.BONUSES_COUNT_TO_LOAD || 10;

export const BONUS_DETAILS_KEYS = {
  SERVICES: 'SERVICES',
  WAGER_AMOUNT: 'WAGER_AMOUNT',
  DATE: 'DATE',
  MIN_DEPOSIT: 'MIN_DEPOSIT',
  MAX_DEPOSIT: 'MAX_DEPOSIT',
  MIN_DEPOSIT_ACTIVATE: 'MIN_DEPOSIT_ACTIVATE',
  MAX_BONUS: 'MAX_BONUS',
  BONUS_AMOUNT: 'BONUS_AMOUNT',
  CASHBACK: 'CASHBACK',
  CASHBACK_AVAILABLE: 'CASHBACK_AVAILABLE',
  CASHBACK_AMOUNT: 'CASHBACK_AMOUNT',
  MIN_CASHBACK_AMOUNT: 'MIN_CASHBACK_AMOUNT',
  MAX_CASHBACK_AMOUNT: 'MAX_CASHBACK_AMOUNT',
  GAME: 'GAME',
  FREE_SPINS: 'FREE_SPINS'
};

export const BONUS_TYPE = {
  BS_PWB: 'bs_pwb',
  BS_PWS: 'bs_pws',
  BS_FS: 'bs_fs',
  CRM_FUNDS: 'crm_funds',
  CRM_CASHBACK: 'cashback',
  CRM_FREE_SPINS: 'crm_free_spins',
  CRM_RISK_FREE: 'crm_risk_free'
} as const;

export const BFF_BONUS_SECTIONS = {
  ALL: 'all',
  FUNDS: 'funds',
  FREE_SPINS: 'freeSpins',
  RISK_FREE: 'riskFree'
} as const;

export const BFF_BONUS_GROUPS = {
  [BFF_BONUS_SECTIONS.ALL]: [],
  [BFF_BONUS_SECTIONS.FUNDS]: [
    BONUS_TYPE.BS_PWB,
    BONUS_TYPE.BS_FS,
    BONUS_TYPE.CRM_FUNDS
  ],
  [BFF_BONUS_SECTIONS.FREE_SPINS]: [
    BONUS_TYPE.CRM_FREE_SPINS,
    BONUS_TYPE.BS_PWS
  ],
  [BFF_BONUS_SECTIONS.RISK_FREE]: [BONUS_TYPE.CRM_RISK_FREE]
};

export const BONUSES_TYPES_FOR_IMAGES = {
  BS_PWS_BONUS: 'bsPwsBonus',
  BS_PWB_BONUS: 'bsPwbBonus',
  CRM_FREE_SPIN_BONUS: 'crmFreeSpinBonus',
  CRM_FUNDS_BONUS: 'crmFundsBonus',
  CRM_RISK_FREE_BONUS: 'crmRiskFreeBonus',
  JACKPOT_BONUS: 'jackpotBonus'
};

export const ACCENT_COLOR_TYPE_BY_BONUS = {
  [BONUSES_TYPES_FOR_IMAGES.BS_PWS_BONUS]: 'accent10',
  [BONUSES_TYPES_FOR_IMAGES.BS_PWB_BONUS]: 'accent20',
  [BONUSES_TYPES_FOR_IMAGES.CRM_RISK_FREE_BONUS]: 'accent40',
  [BONUSES_TYPES_FOR_IMAGES.CRM_FREE_SPIN_BONUS]: 'accent50',
  [BONUSES_TYPES_FOR_IMAGES.CRM_FUNDS_BONUS]: 'accent60',
  [BONUSES_TYPES_FOR_IMAGES.JACKPOT_BONUS]: 'accent70'
};

export const PWS_STATUSES_TO_DISPLAY_AMOUNT = [
  bonusSystemStates.WAGERING,
  bonusSystemStates.COMPLETED
];

export const BONUS_HISTORY_STATUSES = [
  bonusSystemStates.EXPIRED_PROPOSED,
  bonusSystemStates.EXPIRED_POTENTIAL,
  bonusSystemStates.EXPIRED_SPINNING,
  bonusSystemStates.EXPIRED_WAGERING_PERIOD,
  bonusSystemStates.CANCELED_BY_PLAYER,
  bonusSystemStates.CANCELED_BY_MANAGER,
  bonusSystemStates.COMPLETED
];

export const BONUS_FIAT_CURRENCIES = [
  'USD',
  'UAH',
  'GBP',
  'CAD',
  'NOK',
  'NZD',
  'INR',
  'SEK',
  'EUR',
  'NGN',
  'ARS',
  'BRL',
  'CHF',
  'MXN',
  'PEN',
  'PYG',
  'DKK',
  'PLN',
  'HUF',
  'AUD'
];

export const UP_TO_REGEX = /up\s+to\s*$/i;

export const BONUS_FIELDS_TO_CONVERT = [
  'bonusAmount',
  'bonusSum',
  'maxBonusAmount',
  'amountForWager',
  'wageredAmount',
  'outputBetTotal',
  'outputMaxTotal',
  'triggerSettings.currency.minDeposit',
  'triggerSettings.currency.maxDeposit'
];

export const SPLIT_BONUS_STATES = [
  bonusSystemStates.POTENTIAL,
  bonusSystemStates.EXPIRED_POTENTIAL
];
