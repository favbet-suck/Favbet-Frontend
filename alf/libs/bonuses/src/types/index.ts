import { DateTime, Duration } from 'luxon';
import { z } from 'zod';
import {
  BonusTemplateSchema,
  BonusTemplatesStateSchema,
  BsBonusSchema,
  BsDepositWithdrawBonusSchema,
  BsWagerBonusSchema,
  CrmFreeSpinBonusSchema,
  CrmFundsBonusSchema,
  CrmRiskFreeBonusSchema,
  CrmWagerBonusSchema
} from '../schemas';

export type CrmWagerBonusType = z.infer<typeof CrmWagerBonusSchema>;

export type BsWagerBonusType = z.infer<typeof BsWagerBonusSchema>;
export type BsSocketWagerBonusType = {
  bonusTemplateId: string;
  bonusId: string;
  wageredAmount: string;
  amountForWager: string;
  wageredPercent: number;
  currency: string;
};

export type BonusSystemStateKeys =
  | 'potential'
  | 'expired_potential'
  | 'proposed'
  | 'wagering'
  | 'expired_proposed'
  | 'expired_wagering_period'
  | 'spinning'
  | 'expired_spinning'
  | 'cancelled_by_manager'
  | 'cancelled_by_player'
  | 'completed';

export type NormalizedBsWagerBonusType = {
  status: BonusSystemStateKeys;
  campaignId: number;
  name: string;
  outputBetTotal: number | null;
  outputMaxTotal: number | null;
  wageredPercent: number | null;
  bonusCurrency: string;
  maxBonusAmount: number;
  isSplitBsBonus?: boolean;
  splitBonusFreeSpinsCount?: string;
  splitBonusTranslationKey?: string;
};

export type BsDepositWithdrawBonusType = z.infer<
  typeof BsDepositWithdrawBonusSchema
>;

export type BsBonusType = z.infer<typeof BsBonusSchema>;
export type CrmFundsBonusType = z.infer<typeof CrmFundsBonusSchema>;
export type CrmRiskFreeBonusType = z.infer<typeof CrmRiskFreeBonusSchema>;
export type CrmFreeSpinBonusType = z.infer<typeof CrmFreeSpinBonusSchema>;

type RefactoredCurrencyBsBonusType = Omit<BsBonusType, 'currency'> & {
  currency: string;
};

export type BonusTriggerSettings = {
  currency: {
    currency: string;
    maxDeposit: number;
    minDeposit: number;
  };
  currencies: {
    currency: string;
    maxDeposit: number;
    minDeposit: number;
  }[];
  bonusAmountType: 'percent' | 'fixed';
  percentOfDeposit: number;
};

export type NormalizedBsBonusType = RefactoredCurrencyBsBonusType & {
  status: BonusSystemStateKeys;
  bonusModelId: number;
  bonusName: string;
  bonusSum: number | null;
  currency: string;
  currencyData: {
    formattedCurrency: string;
    currency: string;
    casinoMinBetAmount: number | null;
    casinoMaxBetAmount: number | null;
    sportsbookMinBetAmount: number | null;
    sportsbookMaxBetAmount: number | null;
  };
  triggeredCurrency: string | null;
  outputBetTotal: number | null;
  outputMaxTotal: number;
  state: BonusSystemStateKeys;
  services: string;
  maxActivationTime?: {
    sec: number;
  };
  isBsBonus: boolean;
  triggerSettings: BonusTriggerSettings | null;
  bonusContentId: string;
  bonusContent: string;
  imageColorAccent: string;
  isSplitBsBonus?: boolean;
  splitBonusFreeSpinsCount?: string;
  splitBonusTranslationKey?: string;
};

export type BonusDetailItem = {
  key?: string;
  name: string;
  value: string;
  amount?: number;
  currency?: string;
  isBonusAmount?: boolean;
  isAlwaysWithoutOpacity?: boolean;
};

export type DoubleNormalizedBsBonusType = NormalizedBsBonusType & {
  bonusImageType: string;
  isShowWagerButton: boolean;
  isBonusSystemProposed: boolean;
  isBonusSystemPotential: boolean;
  isShowButton: boolean;
  isNoWallet: boolean;
  isBonusSpinning: boolean;
  buttonType: string;
  isWagerEnabled: boolean;
  progressBarStatus: string;
  isCountdownTimerEnabled: boolean;
  countdownTimerTitle: string;
  expireTime: {
    ms: number;
  };
  bonusDetailsList: BonusDetailItem[];
};

export type NormalizedCrmFundsBonusType = CrmFundsBonusType & {
  bonusImageType: string;
  isShowWagerButton: boolean;
  isActivation: boolean;
  isPotential: boolean;
  isWagerAvailable: boolean;
  isCanAccept: boolean;
  isShowButton: boolean;
  isNoWallet: boolean;
  buttonType: string;
  isWagerEnabled: boolean;
  progressBarStatus: string;
  isCountdownTimerEnabled: boolean;
  countdownTimerTitle: string;
  expireTime: {
    ms: number;
  };
  bonusDetailsList: BonusDetailItem[];
  imageColorAccent: string;
};

export type NormalizedCrmRiskFreeBonusType = CrmRiskFreeBonusType & {
  isActivation: boolean;
  isActive: boolean;
  isShowButton: boolean;
  isCountdownTimerEnabled: boolean;
  countdownTimerTitle: string;
  buttonType: string;
  expireTime: {
    ms: number;
  };
  bonusDetailsList: BonusDetailItem[];
  imageColorAccent: string;
};

export type NormalizedCrmFreeSpinBonusType = CrmFreeSpinBonusType & {
  bonusId: number;
  bonusName: string;
  isWagerAvailable: boolean;
  isShowWagerButton: boolean;
  isCanAccept: boolean;
  isReleased: boolean;
  isNoWallet: boolean;
  isPotential: boolean;
  isActivation: boolean;
  isShowButton: boolean;
  buttonType: string;
  expireTime: {
    ms: number;
  };
  bonusDetailsList: BonusDetailItem[];
  isWagerEnabled: boolean;
  progressBarStatus: string;
  isExpireTimeEnabled: boolean;
  isCountdownTimerEnabled: boolean;
  countdownTimerTitle: string;
  imageColorAccent: string;
};

export type StoredBonusesStructureType<T> = {
  data: Record<number, T>;
  ids: number[];
  totalCount: number;
};

export type BonusSectionsType = 'all' | 'funds' | 'freeSpins' | 'riskFree';

export type StoredBffBonusesStructureType<T> = {
  data: Record<number, T>;
  sections: Record<string, { ids: number[]; isNextPageExist: boolean }>;
};

export type BonusImageTemplateType = z.infer<typeof BonusTemplateSchema>;

export type BonusConvertationConfigType = {
  currency: string;
  fieldsToConvert: string[];
  isError: boolean;
  isLoaded: boolean;
  rates: Record<string, number>;
};

export type BonusTypesKeys =
  | 'bs_pwb'
  | 'bs_pws'
  | 'bs_fs'
  | 'crm_funds'
  | 'crm_free_spins'
  | 'crm_risk_free';

export type JackpotWin = {
  id: number;
  userId: number;
  walletAmount: number;
  walletCurrency: string;
  userAmount: number;
  userCurrency: string;
  status: 'accepted' | 'available' | 'expired';
  internalTransactionId: number;
  createdAt: string;
  updatedAt: string;
  providerGameId: string;
  providerId: number;
  providerTransactionId: string;
  cashdeskId: number;
  partnerId: number;
  internalGameId: string;
  jackpotType?: 'major' | 'mega' | 'mini' | 'minor';
  walletType: 'real' | 'preWagerBonus';
  internalRoundId: number;
  expiresAt: string;
  userIp: string;
  error: string;
  sessionId: string;
  platform: number;
  operationId: number;
  manual: boolean;
  comment: string | null;
  requestId: string;
  bonusTemplateId: number;
  jackpotId?: number;
};

export type NormalizedJackpotBonusType = JackpotWin & {
  bonusId: number;
  isShowButton: boolean;
  isCountdownTimerEnabled: boolean;
  expireTime: {
    sec: number;
    ms: number;
  };
  bonusDetailsList: BonusDetailItem[];
  imageColorAccent: string;
  isJackpotBonus: boolean;
};

export type BonusesStateType = {
  crmWagerBonuses: CrmWagerBonusType[];
  bsWagerBonus: BsWagerBonusType | Record<string, never>;
  bsDepositBonuses: BsDepositWithdrawBonusType[];
  bsWithdrawBonuses: BsDepositWithdrawBonusType[];
  bonusDetails:
    | NormalizedBsBonusType
    | CrmFundsBonusType
    | CrmRiskFreeBonusType
    | CrmFreeSpinBonusType
    | Record<string, never>;
  isUpdateFreeSpinBonusList: boolean;
  isUpdateFundsBonusList: boolean;
  isBonusTemplatesImagesLoaded: boolean;
  bonusTemplatesImages:
    | {
        baseUrl: string;
        defaultBonusImage: string;
        bsTemplates: BonusImageTemplateType[];
        crmTemplates: BonusImageTemplateType[];
        defaultBonusImageByType: Record<string, string>;
      }
    | Record<string, never>;
  jackpotsWinsBonuses: JackpotWin[];
  convertationConfig: BonusConvertationConfigType | Record<string, never>;
  bffBonuses: StoredBffBonusesStructureType<
    | NormalizedBsBonusType
    | CrmFundsBonusType
    | CrmFreeSpinBonusType
    | CrmRiskFreeBonusType
  >;
  bffBonusesHistory: StoredBffBonusesStructureType<
    | NormalizedBsBonusType
    | CrmFundsBonusType
    | CrmFreeSpinBonusType
    | CrmRiskFreeBonusType
  >;
  crmFundsBonuses: StoredBonusesStructureType<CrmFundsBonusType>;
  crmFundsBonusesHistory: StoredBonusesStructureType<CrmFundsBonusType>;
  bsBonuses: StoredBonusesStructureType<NormalizedBsBonusType>;
  bsBonusesHistory: StoredBonusesStructureType<NormalizedBsBonusType>;
  freeSpinBonuses: StoredBonusesStructureType<CrmFreeSpinBonusType>;
  freeSpinBonusesHistory: StoredBonusesStructureType<CrmFreeSpinBonusType>;
  riskFreeBonuses: StoredBonusesStructureType<CrmRiskFreeBonusType>;
  riskFreeBonusesHistory: StoredBonusesStructureType<CrmRiskFreeBonusType>;
};

export type BonusTemplateType = z.infer<typeof BonusTemplatesStateSchema>;

export type UserDataType = {
  wallets: {
    walletId: number | string;
  }[];
  userBalance: number;
  feWallets?: {
    walletId: number | string;
  }[];
};

export type MacrosFieldsType = {
  // all fields here depends on bonus content, so that is why all fields are optional
  start_date?: DateTime;
  end_date?: DateTime;
  bonus_type?: string;
  multiplier_wager?: number;
  amount_for_wager?: number;
  multiplier_max_bonus_profit?: number;
  max_bonus_profit?: number;
  bonus_proposed_date?: DateTime;
  wagering_start_date?: DateTime;
  bonus_amount?: number | null;
  currency?: string;
  time_to_activate?: Duration;
  time_to_wager?: Duration;
  service?: string[];
  minimum_casino_bet_amount?: number | null;
  maximum_casino_bet_amount?: number | null;
  minimum_sport_bet_amount?: number | null;
  maximum_sport_bet_amount?: number | null;
  sportsbook_bet_type?: string[];
  bet_min_odd?: number | null;
  bonus_amount_type?: string | null;
  bonus_amount_fixed?: number | null;
  percentage_deposit_values?: number | null;
  min_deposit?: number | null;
  max_deposit?: number | null;
  game_name?: string | null;
  free_spin_count?: number | null;
  max_bonus_amount?: number | null;
  provider_name?: string | null;
};

export type NormalizedBsDepositBonus = Omit<BsBonusType, 'type'> & {
  bonusModelId: number;
  isBsBonus: boolean;
  type: string;
  imageColorAccent: string;
  fullBonusTitle: string;
};

type NormalizationCrmDepositBonusFields = {
  type: string;
  imageColorAccent: string;
  fullBonusTitle: string;
};

export type NormalizedCrmDepositFundsBonus = CrmFundsBonusType &
  NormalizationCrmDepositBonusFields;
export type NormalizedCrmDepositFreeSpinBonus = CrmFreeSpinBonusType &
  NormalizationCrmDepositBonusFields & { bonusId: number };

export type WageredBonusType = {
  amount: string;
  currency: string;
  availableBonusCount: number;
  singleCurrency?: string;
  maxBonusAmount?: number;
};

export type ProposedBonusType = {
  campaignId: number;
  campaignName: string;
  bonusId: number;
  singleCurrency?: string;
  maxBonusAmount?: number;
};

export type PwbNotificationType = {
  type: 'preWagerBonusWagered' | 'preWagerBonusProposed';
  data: ProposedBonusType | WageredBonusType;
};

export type FilterParams = {
  currentPage?: number;
  pageSize?: number | string;
  language?: string;
  stateList: number[];
  bonusCurrency?: string;
};
