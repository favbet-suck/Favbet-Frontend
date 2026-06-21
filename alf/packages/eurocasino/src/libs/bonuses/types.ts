export type ActionTypes = 'color1' | 'color2' | 'color3' | 'color4' | 'color5';
export type FormFactor = 'mobile' | 'tablet' | 'desktop' | number;

export type Indents =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'quaternary'
  | 'quinary';

export type TimeValue = {
  ms: number;
};

export type BonusDetailsItem = {
  key?: string;
  name: string;
  value: string;
  amount?: number;
  currency?: string;
  isBonusAmount?: boolean;
  isAlwaysWithoutOpacity?: boolean;
  isNotDisabled?: boolean;
};

export type FreeSpinBonusType = {
  freespinId: number;
  bonusModelId: number;
  remainCount: number;
  freespinName: string;
  freespinNote: string;
  state: number;
  stateDesc: string;
  gameId: string;
  partnerGameId: string;
  leadId: number;
  userId: number;
  gameName: string;
  freespinCount: number;
  betLevel: number;
  bet: number;
  lineNumber: number;
  freespinTime: TimeValue;
  expireTime: TimeValue;
  acceptMode: number;
  outputBetCount: number;
  outputBetTotal: number;
  outputMaxCount: number;
  maxActivationTime: TimeValue;
  isWager: boolean;
  isGameManagement: boolean;
  acceptModeDesc: string;
  bonusDescription: string;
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
  bonusDetailsList: BonusDetailsItem[];
  isWagerEnabled: boolean;
  progressBarStatus: string;
  isExpireTimeEnabled: boolean;
  isCountdownTimerEnabled: boolean;
  countdownTimerTitle: string;
};

export type FundsBonusType = {
  // campaigns
  campaignId: number;
  bonusId: number;
  campaignName: string;
  status: string;
  type: string[];
  sportsbookType: string[];
  offerCount: number;
  wagerMultiplier: number;
  wageredAmount: number;
  amountForWager: number;
  wageredPercent: number;
  sportsbookMinOdd: number | null;
  timeToActivate: number;
  timeToWager: number;
  timeToActivateDaysHours: string;
  timeToWagerDaysHours: string;
  cantWagerAfterCampaignEnd: boolean;
  activatedAt: string | null;
  deactivatedAt: string | null;
  startedAt: string;
  endedAt: string;
  updatedAt: string;
  bonusType: string;
  bonusAmount: number | null;
  bonusProposedDate: string;
  bonusProposedTimestamp: number;
  maxBonusProfit: number;
  multiplierMaxBonusProfit: number;
  currency: string;
  contentTemplate: string;
  activatedAtTimestamp: number | null;
  deactivatedAtTimestamp: number | null;
  startedAtTimestamp: number;
  endedAtTimestamp: number;
  activationExpiredAtTimestamp: number;
  wageringExpiredAtTimestamp: number | null;
  updatedAtTimestamp: number;
  triggerType: string;
  bonusDescription: string;
  triggerSettings: {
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
    bonusAmountType: string;
    percentOfDeposit: number;
  };
  isSelectedDeposit: boolean;
  providerId: number | null;
  gameId: number | null;
  gameName: string | null;
  betLevelType: string | null;
  freeSpinCount: number | null;
  bonusModelId: number;
  bonusName: string;
  bonusSum: number | null;
  currencyData: {
    currency: string;
    casinoMinBetAmount: number;
    casinoMaxBetAmount: number;
    sportsbookMinBetAmount: number | null;
    sportsbookMaxBetAmount: number | null;
    formattedCurrency: string;
  };
  outputBetTotal: number;
  outputMaxTotal: number;
  state: string;
  services: string;
  maxActivationTime: TimeValue;
  isBsBonus: boolean;
  bonusContentId: string;
  bonusImageType: string;
  isShowWagerButton: boolean;
  isActivation: boolean;
  isPotential: boolean;
  isWagerAvailable: boolean;
  isBonusSystemProposed: boolean;
  isBonusSystemPotential: boolean;
  isCanAccept: boolean;
  isShowButton: boolean;
  isNoWallet: boolean;
  buttonType: string;
  isWagerEnabled: boolean;
  progressBarStatus: string;
  isCountdownTimerEnabled: boolean;
  countdownTimerTitle: string;
  expireTime: TimeValue;
  bonusDetailsList: BonusDetailsItem[];
  // getbonuslist
  bonusTitle: string;
  bonusDescr: string;
  isCashback: boolean;
  imageUrl: string;
  promoPage: string;
  stateDesc: string;
  leadId: number;
  userId: number;
  fullName: string;
  inputBetCount: number;
  inputBetTotal: string;
  inputMaxCount: number;
  inputMaxTotal: string;
  incomeSum: string;
  outputBetCount: number;
  outputMaxCount: number;
  bonusTime: TimeValue;
  acceptMode: number;
  acceptModeDesc: string;
  rejectMode: number;
  rejectModeDesc: string;
  isWager: boolean;
  bonusMinSum: string;
  bonusMaxSum: string;
  incomeDepositMin: string;
  incomeDepositMax: string;
  outputBetType: number;
  limitCalcPercent: string;
  instrumentList: number[];
};
