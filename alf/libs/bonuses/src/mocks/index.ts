import {
  BFF_BONUS_SECTIONS,
  BONUS_DETAILS_KEYS,
  BONUSES_COUNT_TO_LOAD,
  bonusSystemStates,
  freeSpinStatesMap,
  fundsStatesMap,
  progressBarStates,
  riskFreeStatesMap
} from '../constants';
import { BonusTemplateType, BsBonusType } from '../types';

export const fetchFundsCrmBonusesCountResponse = 1;
export const fetchFreeSpinBonusesCountResponse = 1;
export const fetchRiskFreeBonusesCountResponse = 1;

export const bsBonusesCount = 1;

export const crmWagerBonus1 = {
  name: 'Rise Of Egypt',
  count: 4,
  outputMaxTotal: 50,
  outputBetTotal: 7,
  currency: 'USD',
  lastUpdate: '2022-10-13T09:18:04.932Z',
  type: 'freespin'
};

export const crmWagerBonus2 = {
  name: 'AWB linked for many currencies',
  count: 61,
  outputMaxTotal: 140,
  outputBetTotal: 0,
  currency: 'USD',
  lastUpdate: '2023-10-11T20:25:56.039Z',
  type: 'realmoney'
};

export const fetchCrmWagerBonusesResponse = {
  errorCode: 0,
  errorText: 'Success',
  response: [crmWagerBonus1, crmWagerBonus2]
};

export const bsActiveBonus = {
  state: 'wagering' as const,
  campaignId: 1,
  bonusId: 1,
  campaignName: 'Some campaign name',
  contentTemplate: 'Content template example',
  campaignUserId: 1,
  wageredAmount: 10,
  amountForWager: 100,
  wageredPercent: 10,
  currency: 'USD',
  triggeredCurrency: 'USD',
  singleCurrency: 'EUR',
  maxBonusAmount: 100
};

export const normalizedBsActiveBonus = {
  name: 'Some campaign name',
  campaignId: 1,
  outputMaxTotal: 100,
  outputBetTotal: 10,
  wageredPercent: 10,
  bonusCurrency: 'USD',
  maxBonusAmount: 100,
  isSplitBsBonus: false,
  status: 'wagering' as const
};

export const fetchBsActiveBonusResponse = {
  status: 'success',
  data: bsActiveBonus
};

export const bsActiveWithdrawBonus = {
  campaignId: 12,
  bonusId: 12,
  campaignName: 'First registration bonus',
  type: ['casino' as const],
  sportsbookType: ['single' as const],
  offerCount: 1,
  wagerMultiplier: 10,
  wageredAmount: 70.5,
  amountForWager: '100.20',
  wageredPercent: 50.4,
  sportsbookMinOdd: 20.75,
  timeToActivate: 10800,
  timeToWager: 70000,
  timeToActivateDaysHours: '1:6',
  timeToWagerDaysHours: '0:10',
  activatedAt: '14.10.2022 13:04:48',
  deactivatedAt: '14.10.2022 13:04:48',
  startedAt: '14.10.2022 13:04:48',
  endedAt: '14.10.2022 13:04:48',
  updatedAt: '14.10.2022 13:04:48',
  bonusType: 'prewager' as const,
  bonusAmount: '10.50',
  maxBonusProfit: 10,
  multiplierMaxBonusProfit: 2.5,
  bonusProposedDate: '14.10.2022 13:04:48',
  cantWagerAfterCampaignEnd: false,
  currency: {
    currency: 'USD',
    casinoMinBetAmount: 5,
    casinoMaxBetAmount: 200,
    sportsbookMinBetAmount: 5,
    sportsbookMaxBetAmount: 5
  },
  contentTemplate: 'Content template example',
  activatedAtTimestamp: 1718006560,
  deactivatedAtTimestamp: 1718006560,
  startedAtTimestamp: 1718006560,
  endedAtTimestamp: 1718006560,
  updatedAtTimestamp: 1718006560,
  bonusProposedTimestamp: 1718006560,
  activationExpiredAtTimestamp: 1718006560,
  wageringExpiredAtTimestamp: 1718006560,
  triggerType: 'deposit',
  triggerSettings: {
    percentOfDeposit: 5,
    bonusAmountType: 'percent' as const,
    currencies: [
      {
        currency: 'USD',
        maxDeposit: 1000,
        minDeposit: 100
      }
    ]
  },
  isSelectedDeposit: false,
  providerId: 1,
  gameId: 1,
  gameName: 'Game name',
  betLevelType: 2,
  freeSpinCount: 10,
  status: 'wagering' as const
};

export const fetchBsActiveWithdrawBonusesResponse = {
  totalCount: 1,
  campaigns: [bsActiveWithdrawBonus]
};

export const bsActiveDepositBonus = {
  campaignId: 12,
  bonusId: 12,
  campaignName: 'First registration bonus',
  type: ['casino' as const],
  sportsbookType: ['single' as const],
  offerCount: 1,
  wagerMultiplier: 10,
  wageredAmount: 70.5,
  amountForWager: '100.20',
  wageredPercent: 50.4,
  sportsbookMinOdd: 20.75,
  timeToActivate: 10800,
  timeToWager: 70000,
  timeToActivateDaysHours: '1:6',
  timeToWagerDaysHours: '0:10',
  activatedAt: '14.10.2022 13:04:48',
  deactivatedAt: '14.10.2022 13:04:48',
  startedAt: '14.10.2022 13:04:48',
  endedAt: '14.10.2022 13:04:48',
  updatedAt: '14.10.2022 13:04:48',
  bonusType: 'prewager' as const,
  bonusAmount: '10.50',
  maxBonusProfit: 10,
  multiplierMaxBonusProfit: 2.5,
  bonusProposedDate: '14.10.2022 13:04:48',
  cantWagerAfterCampaignEnd: false,
  currency: {
    currency: 'USD',
    casinoMinBetAmount: 5,
    casinoMaxBetAmount: 200,
    sportsbookMinBetAmount: 5,
    sportsbookMaxBetAmount: 5
  },
  contentTemplate: 'Content template example',
  activatedAtTimestamp: 1718006560,
  deactivatedAtTimestamp: 1718006560,
  startedAtTimestamp: 1718006560,
  endedAtTimestamp: 1718006560,
  updatedAtTimestamp: 1718006560,
  bonusProposedTimestamp: 1718006560,
  activationExpiredAtTimestamp: 1718006560,
  wageringExpiredAtTimestamp: 1718006560,
  triggerType: 'deposit',
  triggerSettings: {
    percentOfDeposit: 5,
    bonusAmountType: 'percent' as const,
    currencies: [
      {
        currency: 'USD',
        maxDeposit: 1000,
        minDeposit: 100
      }
    ]
  },
  isSelectedDeposit: true,
  providerId: 1,
  gameId: 1,
  gameName: 'Game name',
  betLevelType: 2,
  freeSpinCount: 10,
  status: 'potential' as const
};

export const fetchBsActiveDepositBonusesResponse = {
  totalCount: 1,
  campaigns: [bsActiveDepositBonus]
};

// Funds bonuses

export const crmFundsBonusDetails = {
  status: 'potential' as const,
  typeCheckingBonusType: 'crm_funds' as const,
  imageColorAccent: 'accent60',
  bonusId: 8734397,
  bonusModelId: 437,
  bonusName: '(ТЕСТ) Cashback deposit',
  bonusTitle: '',
  bonusDescr: '',
  isCashback: true,
  imageUrl: '',
  promoPage: '',
  state: 0,
  stateDesc: 'BONUS_POTENCIAL',
  leadId: 2178902,
  userId: 4155623,
  fullName: '(ТЕСТ) Cashback deposit',
  currency: 'USD',
  inputBetCount: 0,
  inputBetTotal: '0',
  inputMaxCount: 0,
  inputMaxTotal: '0',
  incomeSum: '0',
  outputBetCount: 0,
  outputBetTotal: 0,
  outputMaxCount: 0,
  outputMaxTotal: 0,
  bonusTime: {
    sec: 1715081213,
    usec: 9816
  },
  maxActivationTime: {
    sec: 1725881213,
    usec: 9816
  },
  acceptMode: 0,
  acceptModeDesc: 'ACCEPT_DISABLE',
  rejectMode: 2,
  rejectModeDesc: 'REJ_ENABLED',
  isWager: false,
  bonusMinSum: '10.00',
  bonusMaxSum: '1000.00',
  incomeDepositMin: '10.00',
  incomeDepositMax: '100000.00',
  outputBetType: 59,
  limitCalcPercent: '47.17',
  bonusDescription: ''
};

export const bsFundsBonusDetails = {
  campaignId: 12,
  bonusId: 12,
  campaignName: 'First registration bonus',
  type: ['casino' as const],
  sportsbookType: ['single' as const],
  offerCount: 1,
  wagerMultiplier: 10,
  wageredAmount: 70.5,
  amountForWager: '100.20',
  wageredPercent: 50.4,
  sportsbookMinOdd: 20.75,
  timeToActivate: 10800,
  imageColorAccent: 'accent20',
  timeToWager: 70000,
  timeToActivateDaysHours: '1:6',
  timeToWagerDaysHours: '0:10',
  activatedAt: '14.10.2022 13:04:48',
  deactivatedAt: '14.10.2022 13:04:48',
  startedAt: '14.10.2022 13:04:48',
  endedAt: '14.10.2022 13:04:48',
  updatedAt: '14.10.2022 13:04:48',
  bonusType: 'prewager' as const,
  bonusAmount: '10.50',
  maxBonusProfit: 10,
  multiplierMaxBonusProfit: 2.5,
  bonusProposedDate: '14.10.2022 13:04:48',
  currency: {
    currency: 'USD',
    casinoMinBetAmount: 5,
    casinoMaxBetAmount: 200,
    sportsbookMinBetAmount: 5,
    sportsbookMaxBetAmount: 5
  },
  contentTemplate: 'snippet_1',
  activatedAtTimestamp: 1718006560,
  deactivatedAtTimestamp: 1718006560,
  startedAtTimestamp: 1718006560,
  endedAtTimestamp: 1718006560,
  updatedAtTimestamp: 1718006560,
  bonusProposedTimestamp: 1718006560,
  activationExpiredAtTimestamp: 1718006560,
  wageringExpiredAtTimestamp: 1718006560,
  triggerType: 'deposit',
  triggerSettings: {
    percentOfDeposit: 5,
    bonusAmountType: 'percent' as const,
    currencies: [
      {
        currency: 'USD',
        maxDeposit: 1000,
        minDeposit: 100
      }
    ]
  },
  isSelectedDeposit: false,
  providerId: 1,
  gameId: 1,
  gameName: 'Game name',
  freeSpinCount: 10,
  status: 'proposed' as const
};

export const crmFundsBonus = {
  status: 'potential' as const,
  imageColorAccent: 'accent60',
  bonusSum: '50',
  typeCheckingBonusType: 'crm_funds' as const,
  bonusId: 8778755,
  bonusModelId: 437,
  bonusName: '(ТЕСТ) Cashback deposit',
  isCashback: true,
  imageUrl: '',
  promoPage: '',
  state: 0,
  stateDesc: 'BONUS_POTENCIAL',
  leadId: 309924,
  userId: 1368059,
  fullName: '(ТЕСТ) Cashback deposit',
  currency: 'USD',
  inputBetCount: 0,
  inputBetTotal: '0',
  inputMaxCount: 0,
  inputMaxTotal: '0',
  incomeSum: '0',
  outputBetCount: 0,
  outputBetTotal: 0,
  outputMaxCount: 0,
  outputMaxTotal: 0,
  bonusTime: {
    sec: 1717064713,
    usec: 10559
  },
  maxActivationTime: {
    sec: 1727864713,
    usec: 10559
  },
  acceptMode: 0,
  acceptModeDesc: 'ACCEPT_DISABLE',
  rejectMode: 2,
  rejectModeDesc: 'REJ_ENABLED',
  isWager: false,
  bonusMinSum: '5.00',
  bonusMaxSum: '120.00',
  incomeDepositMin: '10',
  incomeDepositMax: '1000',
  outputBetType: 59,
  limitCalcPercent: '47.17'
};

export const crmFundsBonusWithChangedId = {
  ...crmFundsBonus,
  bonusId: 1
};

export const normalizedCrmFundsBonus = {
  status: 'potential' as const,
  typeCheckingBonusType: 'crm_funds' as const,
  imageColorAccent: 'accent60',
  bonusId: 8778755,
  bonusModelId: 437,
  bonusName: '(ТЕСТ) Cashback deposit',
  isCashback: true,
  imageUrl: '',
  promoPage: '',
  state: 0,
  stateDesc: 'BONUS_POTENCIAL',
  leadId: 309924,
  userId: 1368059,
  fullName: '(ТЕСТ) Cashback deposit',
  currency: 'USD',
  inputBetCount: 0,
  inputBetTotal: '0',
  inputMaxCount: 0,
  inputMaxTotal: '0',
  incomeSum: '0',
  outputBetCount: 0,
  outputBetTotal: 0,
  outputMaxCount: 0,
  outputMaxTotal: 0,
  bonusTime: {
    sec: 1717064713,
    usec: 10559
  },
  maxActivationTime: {
    sec: 1727864713,
    usec: 10559
  },
  acceptMode: 0,
  acceptModeDesc: 'ACCEPT_DISABLE',
  rejectMode: 2,
  rejectModeDesc: 'REJ_ENABLED',
  isWager: false,
  bonusMinSum: '5.00',
  bonusMaxSum: '120.00',
  incomeDepositMin: '10',
  incomeDepositMax: '1000',
  outputBetType: 59,
  bonusSum: '50',
  limitCalcPercent: '47.17',
  bonusImageType: 'cashback',
  isShowWagerButton: false,
  isActivation: false,
  isPotential: true,
  isWagerAvailable: false,
  isCanAccept: false,
  isShowButton: true,
  isNoWallet: false,
  buttonType: 'deposit',
  isWagerEnabled: false,
  progressBarStatus: '',
  isCountdownTimerEnabled: true,
  countdownTimerTitle: 'Time to deposit',
  expireTime: {
    sec: 1727864713,
    usec: 10559,
    ms: 1727864713000
  },
  bonusDetailsList: [
    {
      key: BONUS_DETAILS_KEYS.MIN_DEPOSIT_ACTIVATE,
      isBonusAmount: true,
      name: 'Min deposit:',
      amount: 10,
      currency: 'USD',
      value: '10 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.CASHBACK,
      name: 'Cashback:',
      value: '47.17%'
    },
    {
      key: BONUS_DETAILS_KEYS.MIN_CASHBACK_AMOUNT,
      isBonusAmount: true,
      name: 'Min cashback amount:',
      amount: 5,
      currency: 'USD',
      value: '5.00 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.MAX_CASHBACK_AMOUNT,
      isBonusAmount: true,
      name: 'Max cashback amount:',
      amount: 120,
      currency: 'USD',
      value: '120.00 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.SERVICES,
      name: 'Services:',
      value: 'Sports + Casino'
    }
  ]
};

export const normalizedNotAchievedFundsBonus = {
  ...normalizedCrmFundsBonus,
  bonusDetailsList: [
    {
      key: BONUS_DETAILS_KEYS.MIN_DEPOSIT_ACTIVATE,
      isBonusAmount: true,
      name: 'Min deposit:',
      amount: 10,
      currency: 'USD',
      value: '10 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.CASHBACK,
      name: 'Cashback:',
      value: '47.17%'
    },
    {
      key: BONUS_DETAILS_KEYS.MIN_CASHBACK_AMOUNT,
      isBonusAmount: true,
      name: 'Min cashback amount:',
      amount: 5,
      currency: 'USD',
      value: '5.00 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.MAX_CASHBACK_AMOUNT,
      isBonusAmount: true,
      name: 'Max cashback amount:',
      amount: 120,
      currency: 'USD',
      value: '120.00 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.SERVICES,
      name: 'Services:',
      value: 'Sports + Casino'
    },
    {
      key: BONUS_DETAILS_KEYS.DATE,
      name: 'Expired date:',
      value: '02.10.2024 | 10:25'
    }
  ],
  buttonType: '',
  countdownTimerTitle: '',
  isCountdownTimerEnabled: false,
  isPotential: false,
  isShowButton: false,
  progressBarStatus: 'expired',
  state: 8
};

export const normalizedProposedCashbackFundsBonus = {
  ...normalizedCrmFundsBonus,
  bonusDetailsList: [
    {
      key: BONUS_DETAILS_KEYS.CASHBACK,
      name: 'Cashback:',
      value: '47.17%'
    },
    {
      key: BONUS_DETAILS_KEYS.MIN_CASHBACK_AMOUNT,
      isBonusAmount: true,
      name: 'Min cashback amount:',
      amount: 5,
      currency: 'USD',
      value: '5.00 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.MAX_CASHBACK_AMOUNT,
      isBonusAmount: true,
      name: 'Max cashback amount:',
      amount: 120,
      currency: 'USD',
      value: '120.00 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.SERVICES,
      name: 'Services:',
      value: 'Sports + Casino'
    }
  ],
  isPotential: false,
  isShowButton: false,
  buttonType: '',
  progressBarStatus: 'notActive',
  state: 1
};

export const normalizedProposedMaxTotalFundsBonus = {
  ...normalizedCrmFundsBonus,
  bonusDetailsList: [
    {
      amount: 50,
      currency: 'USD',
      isBonusAmount: true,
      key: 'BONUS_AMOUNT',
      name: 'Bonus:',
      value: '50 USD'
    },
    {
      isBonusAmount: true,
      name: 'Wagering amount:',
      value: '10 USD'
    }
  ],
  bonusImageType: 'funds',
  countdownTimerTitle: 'Hurry up to wager',
  isPotential: false,
  isShowButton: false,
  isCashback: false,
  isWagerEnabled: true,
  buttonType: '',
  progressBarStatus: 'notActive',
  state: 1,
  outputMaxTotal: 10
};

export const normalizedWageringFundsBonus = {
  ...normalizedCrmFundsBonus,
  bonusDetailsList: [
    {
      key: BONUS_DETAILS_KEYS.CASHBACK,
      name: 'Cashback:',
      value: '47.17%'
    },
    {
      key: BONUS_DETAILS_KEYS.MIN_CASHBACK_AMOUNT,
      isBonusAmount: true,
      name: 'Min cashback amount:',
      amount: 5,
      currency: 'USD',
      value: '5.00 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.MAX_CASHBACK_AMOUNT,
      isBonusAmount: true,
      name: 'Max cashback amount:',
      amount: 120,
      currency: 'USD',
      value: '120.00 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.SERVICES,
      name: 'Services:',
      value: 'Sports + Casino'
    }
  ],
  buttonType: '',
  countdownTimerTitle: 'Cashback will be calculated in',
  isPotential: false,
  isShowButton: false,
  progressBarStatus: 'active',
  state: 100
};

export const normalizedWageringNonCashbackFundsBonus = {
  ...normalizedCrmFundsBonus,
  bonusDetailsList: [
    {
      amount: 50,
      currency: 'USD',
      isBonusAmount: true,
      key: 'BONUS_AMOUNT',
      name: 'Bonus:',
      value: '50 USD'
    }
  ],
  buttonType: '',
  countdownTimerTitle: 'Time for activity',
  bonusImageType: 'funds',
  isPotential: false,
  isShowButton: false,
  isCashback: false,
  progressBarStatus: 'active',
  state: 100
};

export const normalizedActivatedFundsBonus = {
  ...normalizedCrmFundsBonus,
  bonusDetailsList: [
    {
      key: BONUS_DETAILS_KEYS.CASHBACK_AVAILABLE,
      isBonusAmount: true,
      name: 'Available cashback:',
      amount: 10,
      currency: 'USD',
      value: '10.00 USD'
    }
  ],
  bonusSum: '10.00',
  buttonType: '',
  countdownTimerTitle: 'Time to accept',
  isPotential: false,
  isShowButton: false,
  state: 2
};

export const doubleNormalizedBsFundsBonus = {
  typeCheckingBonusType: 'bs' as const,
  imageColorAccent: 'accent20',
  campaignId: 12,
  bonusId: 12,
  campaignName: 'First registration bonus',
  type: ['casino' as const],
  sportsbookType: ['single' as const],
  wagerMultiplier: 10,
  wageredAmount: 70.5,
  isBonusSpinning: false,
  amountForWager: 100.2,
  wageredPercent: 50.4,
  sportsbookMinOdd: 20.75,
  timeToActivate: 10800,
  timeToWager: 70000,
  startedAt: '14.10.2022 13:04:48',
  activatedAt: '14.10.2022 13:04:48',
  endedAt: '14.10.2022 13:04:48',
  updatedAt: '14.10.2022 13:04:48',
  bonusType: 'prewager' as const,
  bonusAmount: 10.5,
  maxBonusProfit: 10,
  multiplierMaxBonusProfit: 2.5,
  bonusProposedDate: '14.10.2022 13:04:48',
  currency: 'USD',
  maxBonusAmount: 100,
  currencyData: {
    casinoMaxBetAmount: 200,
    casinoMinBetAmount: 5,
    currency: 'USD',
    sportsbookMaxBetAmount: 5,
    sportsbookMinBetAmount: 5,
    formattedCurrency: '$'
  },
  contentTemplate: 'snippet_1',
  activationExpiredAtTimestamp: 1718006560,
  wageringExpiredAtTimestamp: 1718006560,
  triggerSettings: {
    currency: {
      currency: 'USD',
      maxDeposit: 1000,
      minDeposit: 100
    },
    percentOfDeposit: 5,
    bonusAmountType: 'percent' as const,
    currencies: [
      {
        currency: 'USD',
        maxDeposit: 1000,
        minDeposit: 100
      }
    ]
  },
  isSelectedDeposit: false,
  providerId: 1,
  gameId: 1,
  gameName: 'Game name',
  freeSpinCount: 10,
  triggeredCurrency: 'USD',
  singleCurrency: 'EUR',
  status: 'wagering' as const,
  bonusModelId: 12,
  bonusName: 'First registration bonus',
  bonusSum: 10.5,
  outputBetTotal: 70.5,
  outputMaxTotal: 100.2,
  state: 'wagering' as const,
  services: 'Casino',
  maxActivationTime: {
    sec: 1718006560
  },
  isBsBonus: true,
  bonusContent: '',
  bonusContentId: 'snippet_from_cms_2',
  bonusImageType: 'bonussystem',
  isShowWagerButton: true,
  isActivation: false,
  isPotential: false,
  isWagerAvailable: false,
  isBonusSystemProposed: false,
  isBonusSystemPotential: false,
  isCanAccept: false,
  isShowButton: true,
  isNoWallet: false,
  buttonType: 'wager',
  isWagerEnabled: true,
  progressBarStatus: 'active',
  isCountdownTimerEnabled: true,
  countdownTimerTitle: 'Hurry up to wager',
  expireTime: {
    sec: 1718006560,
    ms: 1718006560000
  },
  bonusDetailsList: [
    {
      isBonusAmount: true,
      key: BONUS_DETAILS_KEYS.BONUS_AMOUNT,
      name: 'Bonus:',
      amount: 10.5,
      currency: 'USD',
      value: '10.5 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.WAGER_AMOUNT,
      name: 'Wager:',
      value: 'x10'
    },
    {
      isBonusAmount: true,
      name: 'Wagering amount:',
      amount: 100.2,
      currency: 'USD',
      value: '100.2 USD'
    },
    {
      name: 'Services:',
      value: 'Casino'
    }
  ]
};

export const doubleNormalizedProposedBsFundsBonus = {
  ...doubleNormalizedBsFundsBonus,
  state: bonusSystemStates.PROPOSED,
  buttonType: 'start',
  countdownTimerTitle: 'Time to activate',
  isBonusSystemProposed: true,
  isShowWagerButton: false,
  isWagerEnabled: false,
  progressBarStatus: '',
  maxBonusAmount: 100
};

export const doubleNormalizedCompletedBsFundsBonus = {
  ...doubleNormalizedBsFundsBonus,
  bonusDetailsList: [
    {
      isBonusAmount: true,
      key: BONUS_DETAILS_KEYS.BONUS_AMOUNT,
      name: 'Bonus:',
      amount: 10.5,
      currency: 'USD',
      value: '10.5 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.WAGER_AMOUNT,
      name: 'Wager:',
      value: 'x10'
    },
    {
      isBonusAmount: true,
      name: 'Wagering amount:',
      amount: 100.2,
      currency: 'USD',
      value: '100.2 USD'
    },
    {
      name: 'Services:',
      value: 'Casino'
    },
    {
      isAlwaysWithoutOpacity: true,
      key: BONUS_DETAILS_KEYS.DATE,
      name: 'Completed:',
      value: '14.10.2022 | 13:04'
    }
  ],
  state: bonusSystemStates.COMPLETED,
  buttonType: '',
  isBonusSystemProposed: false,
  isShowWagerButton: false,
  isCountdownTimerEnabled: false,
  isShowButton: false,
  isWagerEnabled: true,
  progressBarStatus: 'disabled',
  countdownTimerTitle: ''
};

export const doubleNormalizedSpinningBsFundsBonus = {
  ...doubleNormalizedBsFundsBonus,
  bonusDetailsList: [
    {
      key: 'GAME',
      name: 'Game:',
      value: 'Game name'
    },
    {
      key: BONUS_DETAILS_KEYS.WAGER_AMOUNT,
      name: 'Wager:',
      value: 'x10'
    }
  ],
  state: bonusSystemStates.SPINNING,
  buttonType: 'play',
  bonusType: 'freespin' as const,
  countdownTimerTitle: 'Time to activate',
  isBonusSpinning: true,
  isBonusSystemProposed: false,
  isShowWagerButton: false,
  isCountdownTimerEnabled: true,
  isShowButton: true,
  isWagerEnabled: false,
  progressBarStatus: ''
};

export const doubleNormalizedExpiredBsFundsBonus = {
  ...doubleNormalizedCompletedBsFundsBonus,
  bonusDetailsList: [
    {
      isBonusAmount: true,
      key: BONUS_DETAILS_KEYS.BONUS_AMOUNT,
      name: 'Bonus:',
      amount: 10.5,
      currency: 'USD',
      value: '10.5 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.WAGER_AMOUNT,
      name: 'Wager:',
      value: 'x10'
    },
    {
      isBonusAmount: true,
      name: 'Wagering amount:',
      amount: 100.2,
      currency: 'USD',
      value: '100.2 USD'
    },
    {
      name: 'Services:',
      value: 'Casino'
    },
    {
      isAlwaysWithoutOpacity: true,
      key: BONUS_DETAILS_KEYS.DATE,
      name: 'Expired:',
      value: '14.10.2022 | 13:04'
    }
  ],
  progressBarStatus: 'completed',
  state: 'expired_proposed'
};

export const normalizedCrmFundsBonusDetails = {
  status: 'potential' as const,
  typeCheckingBonusType: 'crm_funds' as const,
  imageColorAccent: 'accent60',
  bonusId: 8734397,
  bonusModelId: 437,
  bonusName: '(ТЕСТ) Cashback deposit',
  bonusTitle: '',
  bonusDescr: '',
  isCashback: true,
  imageUrl: '',
  promoPage: '',
  state: 0,
  stateDesc: 'BONUS_POTENCIAL',
  leadId: 2178902,
  userId: 4155623,
  fullName: '(ТЕСТ) Cashback deposit',
  currency: 'USD',
  inputBetCount: 0,
  inputBetTotal: '0',
  inputMaxCount: 0,
  inputMaxTotal: '0',
  incomeSum: '0',
  outputBetCount: 0,
  outputBetTotal: 0,
  outputMaxCount: 0,
  outputMaxTotal: 0,
  bonusTime: {
    sec: 1715081213,
    usec: 9816
  },
  maxActivationTime: {
    sec: 1725881213,
    usec: 9816
  },
  acceptMode: 0,
  acceptModeDesc: 'ACCEPT_DISABLE',
  rejectMode: 2,
  rejectModeDesc: 'REJ_ENABLED',
  isWager: false,
  bonusMinSum: '10.00',
  bonusMaxSum: '1000.00',
  incomeDepositMin: '10.00',
  incomeDepositMax: '100000.00',
  outputBetType: 59,
  limitCalcPercent: '47.17',
  bonusDescription: '',
  bonusImageType: 'cashback',
  isShowWagerButton: false,
  isActivation: false,
  isPotential: true,
  isWagerAvailable: false,
  isCanAccept: false,
  isShowButton: true,
  isNoWallet: false,
  buttonType: 'deposit',
  isWagerEnabled: false,
  progressBarStatus: '',
  isCountdownTimerEnabled: true,
  countdownTimerTitle: 'Time to deposit',
  expireTime: {
    sec: 1725881213,
    usec: 9816,
    ms: 1725881213000
  },
  bonusDetailsList: [
    {
      key: BONUS_DETAILS_KEYS.MIN_DEPOSIT_ACTIVATE,
      isBonusAmount: true,
      name: 'Min deposit:',
      amount: 10,
      currency: 'USD',
      value: '10.00 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.CASHBACK,
      name: 'Cashback:',
      value: '47.17%'
    },
    {
      key: BONUS_DETAILS_KEYS.MIN_CASHBACK_AMOUNT,
      isBonusAmount: true,
      name: 'Min cashback amount:',
      amount: 10,
      currency: 'USD',
      value: '10.00 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.MAX_CASHBACK_AMOUNT,
      isBonusAmount: true,
      name: 'Max cashback amount:',
      amount: 1000,
      currency: 'USD',
      value: '1000.00 USD'
    },
    {
      key: BONUS_DETAILS_KEYS.SERVICES,
      name: 'Services:',
      value: 'Sports + Casino'
    }
  ]
};

export const fetchCrmFundsBonusesListResponse = {
  errorCode: 0,
  response: [crmFundsBonus]
};

export const normalizedCrmFundsBonusesData = {
  data: {
    8778755: crmFundsBonus
  },
  ids: [8778755],
  totalCount: fetchFundsCrmBonusesCountResponse
};

export const bsFundsBonus: BsBonusType = {
  typeCheckingBonusType: 'bs' as const,
  campaignId: 12,
  bonusId: 12,
  campaignName: 'First registration bonus',
  type: ['casino' as const],
  sportsbookType: ['single' as const],
  wagerMultiplier: 10,
  wageredAmount: 70.5,
  amountForWager: 100.2,
  wageredPercent: 50.4,
  sportsbookMinOdd: 20.75,
  timeToActivate: 10800,
  timeToWager: 70000,
  activatedAt: '14.10.2022 13:04:48',
  startedAt: '14.10.2022 13:04:48',
  endedAt: '14.10.2022 13:04:48',
  updatedAt: '14.10.2022 13:04:48',
  bonusType: 'prewager' as const,
  bonusAmount: 10.5,
  maxBonusProfit: 10,
  multiplierMaxBonusProfit: 2.5,
  bonusProposedDate: '14.10.2022 13:04:48',
  currency: {
    currency: 'USD',
    casinoMinBetAmount: 5,
    casinoMaxBetAmount: 200,
    sportsbookMinBetAmount: 5,
    sportsbookMaxBetAmount: 5
  },
  contentTemplate: 'snippet_1',
  activationExpiredAtTimestamp: 1718006560,
  wageringExpiredAtTimestamp: 1718006560,
  triggerSettings: {
    percentOfDeposit: 5,
    bonusAmountType: 'percent' as const,
    currencies: [
      {
        currency: 'USD',
        maxDeposit: 1000,
        minDeposit: 100
      }
    ]
  },
  isSelectedDeposit: false,
  providerId: 1,
  gameId: 1,
  gameName: 'Game name',
  freeSpinCount: 10,
  triggeredCurrency: 'USD',
  singleCurrency: 'EUR',
  status: 'wagering' as const,
  maxBonusAmount: 100
};

export const normalizedBsFundsBonus = {
  typeCheckingBonusType: 'bs' as const,
  campaignId: 12,
  bonusId: 12,
  campaignName: 'First registration bonus',
  type: ['casino' as const],
  sportsbookType: ['single' as const],
  wagerMultiplier: 10,
  wageredAmount: 70.5,
  amountForWager: 100.2,
  wageredPercent: 50.4,
  sportsbookMinOdd: 20.75,
  timeToActivate: 10800,
  timeToWager: 70000,
  imageColorAccent: 'accent20',
  activatedAt: '14.10.2022 13:04:48',
  startedAt: '14.10.2022 13:04:48',
  endedAt: '14.10.2022 13:04:48',
  updatedAt: '14.10.2022 13:04:48',
  bonusType: 'prewager' as const,
  bonusAmount: 10.5,
  maxBonusProfit: 10,
  multiplierMaxBonusProfit: 2.5,
  bonusProposedDate: '14.10.2022 13:04:48',
  currency: 'USD',
  maxBonusAmount: 100,
  currencyData: {
    casinoMaxBetAmount: 200,
    casinoMinBetAmount: 5,
    currency: 'USD',
    sportsbookMaxBetAmount: 5,
    sportsbookMinBetAmount: 5,
    formattedCurrency: '$'
  },
  contentTemplate: 'snippet_1',
  activationExpiredAtTimestamp: 1718006560,
  wageringExpiredAtTimestamp: 1718006560,
  triggerSettings: {
    currency: {
      currency: 'USD',
      maxDeposit: 1000,
      minDeposit: 100
    },
    percentOfDeposit: 5,
    bonusAmountType: 'percent' as const,
    currencies: [
      {
        currency: 'USD',
        maxDeposit: 1000,
        minDeposit: 100
      }
    ]
  },
  isSelectedDeposit: false,
  providerId: 1,
  gameId: 1,
  gameName: 'Game name',
  freeSpinCount: 10,
  triggeredCurrency: 'USD',
  singleCurrency: 'EUR',
  status: 'wagering' as const,
  bonusModelId: 12,
  bonusName: 'First registration bonus',
  bonusSum: 10.5,
  outputBetTotal: 70.5,
  outputMaxTotal: 100.2,
  state: 'wagering' as const,
  services: 'Casino',
  maxActivationTime: {
    sec: 1718006560
  },
  isBsBonus: true,
  bonusContentId: 'snippet_from_cms_2',
  bonusContent: ''
};

export const fetchBsBonusesListResponse = {
  totalCount: bsBonusesCount,
  campaigns: [bsFundsBonus]
};

export const normalizedBsBonusesData = {
  data: {
    12: normalizedBsFundsBonus
  },
  ids: [12],
  totalCount: bsBonusesCount
};

export const fetchBsBonusesHistoryListResponse = {
  totalCount: bsBonusesCount,
  campaigns: [bsFundsBonus]
};

// FreeSpin bonuses

export const freeSpinBonus = {
  typeCheckingBonusType: 'crm_free_spins' as const,
  imageColorAccent: 'accent50',
  freespinId: 10476238,
  bonusModelId: 543,
  remainCount: 7,
  freespinEndTime: {
    sec: 1717066719,
    usec: 10673
  },
  freespinName: 'TEST_AWS_dep_settled',
  state: 5,
  stateDesc: 'FREESPIN_POTENCIAL',
  gameId: '',
  partnerGameId: '',
  leadId: 2305824,
  userId: 4282437,
  imageUrl: '',
  gameName: 'Reel Joke',
  freespinCount: 7,
  betLevel: 2,
  bet: 0,
  lineNumber: 0,
  incomeDepositMin: '1',
  incomeDepositMax: '500',
  freespinTime: {
    sec: 1717066719,
    usec: 10673
  },
  expireTime: {
    sec: 1725706719,
    usec: 10673
  },
  acceptMode: 0,
  outputBetCount: 0,
  outputBetTotal: 0,
  outputMaxCount: 0,
  outputMaxTotal: '25',
  maxActivationTime: {
    sec: 1725706719,
    usec: 10673
  },
  isWager: false,
  isGameManagement: true,
  acceptModeDesc: 'ACCEPT_DISABLE'
};

export const freeSpinBonusWithChangedId = {
  ...freeSpinBonus,
  bonusId: 1
};

export const normalizedFreeSpinBonus = {
  imageColorAccent: 'accent50',
  imageUrl: '',
  typeCheckingBonusType: 'crm_free_spins' as const,
  freespinEndTime: {
    sec: 1717066719,
    usec: 10673
  },
  freespinId: 10476238,
  bonusModelId: 543,
  remainCount: 7,
  freespinName: 'TEST_AWS_dep_settled',
  state: 5,
  stateDesc: 'FREESPIN_POTENCIAL',
  gameId: '',
  partnerGameId: '',
  leadId: 2305824,
  userId: 4282437,
  gameName: 'Reel Joke',
  freespinCount: 7,
  betLevel: 2,
  bet: 0,
  lineNumber: 0,
  incomeDepositMin: '1',
  incomeDepositMax: '500',
  freespinTime: {
    sec: 1717066719,
    usec: 10673
  },
  expireTime: {
    sec: 1725706719,
    usec: 10673,
    ms: 1725706719000
  },
  acceptMode: 0,
  outputBetCount: 0,
  outputBetTotal: 0,
  outputMaxCount: 0,
  outputMaxTotal: '25',
  maxActivationTime: {
    sec: 1725706719,
    usec: 10673
  },
  isWager: false,
  isGameManagement: true,
  acceptModeDesc: 'ACCEPT_DISABLE',
  bonusId: 10476238,
  bonusName: 'TEST_AWS_dep_settled',
  isWagerAvailable: false,
  isShowWagerButton: false,
  isCanAccept: false,
  isReleased: false,
  isNoWallet: false,
  isPotential: true,
  isActivation: false,
  isShowButton: true,
  buttonType: 'deposit',
  bonusDetailsList: [
    {
      name: 'Game:',
      value: 'Reel Joke'
    },
    {
      name: 'Free spins:',
      value: '7 Free spins'
    },
    {
      isBonusAmount: true,
      name: 'Wagering amount:',
      value: '25'
    },
    {
      key: BONUS_DETAILS_KEYS.DATE,
      name: 'Expiry date:',
      value: '07.09.2024 | 10:58'
    }
  ],
  isWagerEnabled: false,
  progressBarStatus: '',
  isCountdownTimerEnabled: true,
  isExpireTimeEnabled: false,
  countdownTimerTitle: 'Time to deposit'
};

export const normalizedWageringFreeSpinBonus = {
  ...normalizedFreeSpinBonus,
  bonusDetailsList: [
    {
      name: 'Game:',
      value: 'Reel Joke'
    },
    {
      name: 'Free spins:',
      value: '7 Free spins'
    },
    {
      isBonusAmount: true,
      name: 'Wagering amount:',
      value: '25'
    }
  ],
  progressBarStatus: progressBarStates.ACTIVE,
  buttonType: 'wager',
  countdownTimerTitle: 'Hurry up to wager',
  isPotential: false,
  isShowWagerButton: true,
  isWagerEnabled: true,
  state: 100
};

export const normalizedProposedFreeSpinBonus = {
  ...normalizedFreeSpinBonus,
  bonusDetailsList: [
    {
      name: 'Game:',
      value: 'Reel Joke'
    },
    {
      name: 'Free spins:',
      value: '7 Free spins'
    },
    {
      isBonusAmount: true,
      name: 'Wagering amount:',
      value: '25'
    }
  ],
  buttonType: '',
  countdownTimerTitle: 'Hurry up to wager',
  isPotential: false,
  isShowButton: false,
  isWagerEnabled: true,
  state: 10,
  progressBarStatus: 'notActive'
};

export const normalizedExpiredFreeSpinBonus = {
  ...normalizedFreeSpinBonus,
  bonusDetailsList: [
    {
      name: 'Game:',
      value: 'Reel Joke'
    },
    {
      name: 'Free spins:',
      value: '7 Free spins'
    },
    {
      isBonusAmount: true,
      name: 'Wagering amount:',
      value: '25'
    },
    {
      key: BONUS_DETAILS_KEYS.DATE,
      name: 'Expired date:',
      value: '07.09.2024 | 10:58'
    }
  ],
  countdownTimerTitle: '',
  isCountdownTimerEnabled: false,
  isExpireTimeEnabled: false,
  outputBetTotal: 0,
  progressBarStatus: 'expired',
  state: 2,
  buttonType: '',
  isPotential: false,
  isShowButton: false,
  isWagerEnabled: true
};

export const freeSpinBonusDetails = {
  typeCheckingBonusType: 'crm_free_spins' as const,
  imageColorAccent: 'accent50',
  freespinId: 10476209,
  imageUrl: '',
  bonusModelId: 1027,
  remainCount: 3,
  freespinName: '(AUTO-TEST)AWS Min Max Deposit',
  state: 5,
  stateDesc: 'FREESPIN_POTENCIAL',
  gameId: '',
  partnerGameId: '',
  leadId: 309924,
  userId: 1368059,
  gameName: 'Reel Joke',
  freespinCount: 3,
  betLevel: 2,
  bet: 0,
  lineNumber: 0,
  freespinEndTime: {
    sec: 1717064728,
    usec: 10330
  },
  freespinTime: {
    sec: 1717064728,
    usec: 10330
  },
  expireTime: {
    sec: 1735064728,
    usec: 10330
  },
  acceptMode: 0,
  outputBetCount: 0,
  outputBetTotal: 0,
  outputMaxCount: 0,
  maxActivationTime: {
    sec: 1735064728,
    usec: 10330
  },
  isWager: false,
  isGameManagement: true,
  acceptModeDesc: 'ACCEPT_DISABLE',
  bonusDescription: '<p>test</p>'
};

export const normalizedFreeSpinBonusDetails = {
  typeCheckingBonusType: 'crm_free_spins' as const,
  imageColorAccent: 'accent50',
  freespinId: 10476209,
  bonusModelId: 1027,
  remainCount: 3,
  freespinName: '(AUTO-TEST)AWS Min Max Deposit',
  state: 5,
  stateDesc: 'FREESPIN_POTENCIAL',
  gameId: '',
  partnerGameId: '',
  leadId: 309924,
  userId: 1368059,
  gameName: 'Reel Joke',
  freespinCount: 3,
  betLevel: 2,
  bet: 0,
  lineNumber: 0,
  freespinTime: {
    sec: 1717064728,
    usec: 10330
  },
  expireTime: {
    sec: 1735064728,
    usec: 10330,
    ms: 1735064728000
  },
  acceptMode: 0,
  outputBetCount: 0,
  outputBetTotal: 0,
  outputMaxCount: 0,
  maxActivationTime: {
    sec: 1735064728,
    usec: 10330
  },
  isWager: false,
  isGameManagement: true,
  acceptModeDesc: 'ACCEPT_DISABLE',
  bonusDescription: '<p>test</p>',
  bonusId: 10476209,
  bonusName: '(AUTO-TEST)AWS Min Max Deposit',
  isWagerAvailable: false,
  isShowWagerButton: false,
  isCanAccept: false,
  isReleased: false,
  isNoWallet: false,
  isPotential: true,
  isActivation: false,
  isShowButton: true,
  buttonType: 'deposit',
  bonusDetailsList: [
    {
      name: 'Game:',
      value: 'Reel Joke'
    },
    {
      name: 'Free spins:',
      value: '3 Free spins'
    },
    {
      name: 'Expiry date:',
      value: '24.12.2024 | 07:25'
    }
  ],
  isWagerEnabled: false,
  progressBarStatus: '',
  isCountdownTimerEnabled: true,
  countdownTimerTitle: 'Time to deposit'
};

export const fetchFreeSpinBonusesListResponse = {
  errorCode: 0,
  response: [freeSpinBonus]
};

export const normalizedFreeSpinBonusesData = {
  data: {
    10476238: freeSpinBonus
  },
  ids: [10476238],
  totalCount: 1
};

export const riskFreeBonus = {
  typeCheckingBonusType: 'crm_risk_free' as const,
  imageColorAccent: 'accent40',
  bonusId: 6704290,
  bonusModelId: 202,
  bonusName: '(ТЕСТ) RiskFree - ручное начисление',
  bonusNote: '',
  state: 1,
  stateDesc: 'ERF_STATE_AVAILABLE',
  gamerId: 2305824,
  betDateReceipt: '2011-08-12T20:17:46.384Z',
  currency: '',
  bonusTime: {
    sec: 1714554112,
    usec: 0
  },
  activationTime: {
    sec: 1773326100,
    usec: 0
  },
  expireTime: {
    sec: 1773326100,
    usec: 0
  },
  acceptMode: 1,
  acceptModeDesc: 'ACCEPT_ENABLE'
};

export const riskFreeBonusWithChangedId = {
  ...riskFreeBonus,
  bonusId: 1
};

export const normalizedRiskFreeBonus = {
  typeCheckingBonusType: 'crm_risk_free' as const,
  imageColorAccent: 'accent40',
  bonusId: 6704290,
  bonusModelId: 202,
  bonusName: '(ТЕСТ) RiskFree - ручное начисление',
  bonusNote: '',
  state: 1,
  stateDesc: 'ERF_STATE_AVAILABLE',
  gamerId: 2305824,
  betDateReceipt: '2011-08-12T20:17:46.384Z',
  currency: '',
  bonusTime: {
    sec: 1714554112,
    usec: 0
  },
  activationTime: {
    sec: 1773326100,
    usec: 0
  },
  expireTime: {
    sec: 1773326100,
    usec: 0,
    ms: 1773326100000
  },
  acceptMode: 1,
  acceptModeDesc: 'ACCEPT_ENABLE',
  isActivation: false,
  isActive: false,
  isShowButton: true,
  isCountdownTimerEnabled: true,
  countdownTimerTitle: 'Time to accept',
  buttonType: 'accept',
  bonusDetailsList: []
};

export const riskFreeBonusDetails = {
  typeCheckingBonusType: 'crm_risk_free' as const,
  imageColorAccent: 'accent40',
  bonusId: 6704289,
  bonusModelId: 202,
  bonusName: '(ТЕСТ) RiskFree - ручное начисление',
  bonusNote: '',
  state: 1,
  stateDesc: 'ERF_STATE_AVAILABLE',
  gamerId: 2305824,
  userId: 4282437,
  currency: '',
  betDateReceipt: '2011-08-12T20:17:46.384Z',
  bonusTime: {
    sec: 1714554103,
    usec: 0
  },
  activationTime: {
    sec: 1773326100,
    usec: 0
  },
  expireTime: {
    sec: 1773326100,
    usec: 0
  },
  acceptMode: 1,
  acceptModeDesc: 'ACCEPT_ENABLE'
};

export const normalizedRiskFreeBonusDetails = {
  typeCheckingBonusType: 'crm_risk_free' as const,
  imageColorAccent: 'accent40',
  bonusId: 6704289,
  bonusModelId: 202,
  bonusName: '(ТЕСТ) RiskFree - ручное начисление',
  bonusNote: '',
  state: 1,
  stateDesc: 'ERF_STATE_AVAILABLE',
  gamerId: 2305824,
  userId: 4282437,
  currency: '',
  bonusTime: {
    sec: 1714554103,
    usec: 0
  },
  activationTime: {
    sec: 1773326100,
    usec: 0
  },
  expireTime: {
    sec: 1773326100,
    usec: 0,
    ms: 1773326100000
  },
  acceptMode: 1,
  acceptModeDesc: 'ACCEPT_ENABLE',
  isActivation: false,
  isActive: false,
  isShowButton: true,
  isCountdownTimerEnabled: true,
  countdownTimerTitle: 'Time to accept',
  buttonType: 'accept',
  bonusDetailsList: []
};

export const normalizedRiskFreeBonusesData = {
  data: {
    6704290: riskFreeBonus
  },
  ids: [6704290],
  totalCount: 1
};

export const fetchRiskFreeBonusesListResponse = {
  errorCode: 0,
  response: [riskFreeBonus]
};

export const bonusesFilterParams = {
  currentPage: 1,
  pageSize: BONUSES_COUNT_TO_LOAD
};

export const fundsBonusesFilterParams = {
  ...bonusesFilterParams,
  stateList: fundsStatesMap.all
};

export const fundsBonusesHistoryFilterParams = {
  ...bonusesFilterParams,
  stateList: fundsStatesMap.history
};

export const freeSpinBonusesFilterParams = {
  ...bonusesFilterParams,
  stateList: freeSpinStatesMap.all
};

export const freeSpinBonusesHistoryFilterParams = {
  ...bonusesFilterParams,
  stateList: freeSpinStatesMap.history
};

export const riskFreeBonusesFilterParams = {
  ...bonusesFilterParams,
  stateList: riskFreeStatesMap.all
};

export const riskFreeBonusesHistoryFilterParams = {
  ...bonusesFilterParams,
  stateList: riskFreeStatesMap.history
};

export const platform = 'desktop';

export const currency = 'USD';

export const formattedCurrency = '$';

export const crmBonusDetailsRequestParams = {
  bonus_id: '8734397',
  lang: 'en',
  time_zone: 'Europe/Kyiv'
};

export const cmsBonusTemplate: BonusTemplateType = {
  enabled: true,
  active: true,
  _id: '63e15a85ec835b001c8df527',
  bonusTemplateId: 'snippet_1',
  bonusTemplateName: 'BT11',
  bonusType: 'afterwager' as const,
  bonusStatesDescriptions: [
    {
      _id: '63f38db911b2df001c97f63b',
      state: 'proposed',
      snippetId: 'snippet_from_cms',
      id: '63f38db911b2df001c97f63b'
    },
    {
      _id: '63f38db911b2df001c97f63c',
      state: 'wagering',
      snippetId: 'snippet_from_cms_2',
      id: '63f38db911b2df001c97f63c'
    }
  ],
  createdAt: '2023-02-06T19:52:37.646Z',
  updatedAt: '2023-02-20T15:12:48.666Z',
  updatedBy: '5f4f5a08cf2fd83696c7853b',
  createdBy: '5f4f5a08cf2fd83696c7853b',
  id: '63e15a85ec835b001c8df527'
};

export const fetchCmsBonusTemplatesResponse = cmsBonusTemplate;

export const jackpotWin = {
  imageColorAccent: 'accent70',
  isJackpotBonus: true,
  id: 5740,
  userId: 28047,
  walletAmount: 2836,
  walletCurrency: 'RON',
  userAmount: 6.1,
  userCurrency: 'USD',
  status: 'accepted' as const,
  internalTransactionId: 4855496,
  createdAt: '2024-02-14T15:28:01+00:00',
  updatedAt: '2024-02-14T15:28:01+00:00',
  providerGameId: 'vs1024dtiger',
  providerId: 147,
  providerTransactionId: '65ccdbc9b480e461fa307725',
  cashdeskId: -149,
  partnerId: 58,
  internalGameId: '7316',
  jackpotType: 'minor' as const,
  walletType: 'real' as const,
  internalRoundId: 580176339000,
  expiresAt: '2024-02-14T16:28:01+00:00',
  userIp: '10.226.109.246',
  error: '',
  sessionId: '2af6953f2a0d9a57654751cab58b965b',
  platform: 1,
  operationId: 5513917,
  manual: false,
  comment: null,
  requestId: 'f2702ac080c0cc581f6377c692a7fb1c',
  bonusTemplateId: 111111
};

export const normalizedJackpotWin = {
  imageColorAccent: 'accent70',
  isJackpotBonus: true,
  id: 5740,
  userId: 28047,
  walletAmount: 2836,
  walletCurrency: 'RON',
  userAmount: 6.1,
  userCurrency: 'USD',
  status: 'accepted' as const,
  internalTransactionId: 4855496,
  createdAt: '2024-02-14T15:28:01+00:00',
  updatedAt: '2024-02-14T15:28:01+00:00',
  providerGameId: 'vs1024dtiger',
  providerId: 147,
  providerTransactionId: '65ccdbc9b480e461fa307725',
  cashdeskId: -149,
  partnerId: 58,
  internalGameId: '7316',
  jackpotType: 'minor' as const,
  walletType: 'real' as const,
  internalRoundId: 580176339000,
  expiresAt: '2024-02-14T16:28:01+00:00',
  userIp: '10.226.109.246',
  error: '',
  sessionId: '2af6953f2a0d9a57654751cab58b965b',
  platform: 1,
  operationId: 5513917,
  manual: false,
  comment: null,
  requestId: 'f2702ac080c0cc581f6377c692a7fb1c',
  bonusTemplateId: 111111,
  bonusId: 5740,
  isShowButton: false,
  isCountdownTimerEnabled: false,
  expireTime: {
    sec: 1707928081,
    ms: 1707928081000
  },
  bonusDetailsList: [
    {
      name: 'Amount:',
      value: '6.1 USD',
      isBonusAmount: true
    },
    {
      name: 'Received:',
      value: '14.02.24 | 15:28'
    },
    {
      name: 'Provider:',
      value: 'Test provider name'
    },
    {
      name: 'Game:',
      value: 'Test game name'
    }
  ]
};

export const fetchJackpotWinsResponse = {
  status: 'success',
  data: {
    items: [jackpotWin]
  }
};

export const userStoreData = {
  activeWallet: {
    baseBalance: 0,
    deposit: 1601.44,
    walletId: '3547578',
    currency: 'USD'
  },
  wallets: [
    {
      walletId: '3547578',
      accountName: 'qwe'
    },
    {
      walletId: '@bonus_10951446',
      accountName: 'asd'
    }
  ]
};

export const userData = {
  userBalance: userStoreData.activeWallet.deposit,
  wallets: userStoreData.wallets
};

export const fetchAllTypesBonusesResponse = {
  bonuses: [
    {
      type: 'bs_pwb',
      data: bsFundsBonus
    },
    {
      type: 'crm_risk_free',
      data: riskFreeBonus
    }
  ],
  pagination: { nextPageExist: false }
};

export const normalizedAllTypesBonusesData = {
  data: {
    12: normalizedBsFundsBonus,
    6704290: riskFreeBonus
  },
  sections: {
    [BFF_BONUS_SECTIONS.ALL]: {
      ids: [12, 6704290],
      isNextPageExist: false
    }
  }
};

export const normalizedAllTypesBonuses = {
  data: {
    12: normalizedBsFundsBonus,
    6704290: riskFreeBonus
  },
  ids: [12, 6704290]
};

export const fetchAllTypesBonusesHistoryResponse = {
  bonuses: [
    {
      type: 'crm_funds',
      data: crmFundsBonus
    },
    {
      type: 'crm_risk_free',
      data: riskFreeBonus
    }
  ],
  pagination: { nextPageExist: false }
};

export const normalizedAllTypesBonusesHistoryData = {
  data: {
    8778755: crmFundsBonus,
    6704290: riskFreeBonus
  },
  sections: {
    [BFF_BONUS_SECTIONS.ALL]: {
      ids: [8778755, 6704290],
      isNextPageExist: false
    }
  }
};

export const normalizedAllTypesBonusesHistory = {
  data: {
    8778755: crmFundsBonus,
    6704290: riskFreeBonus
  },
  ids: [8778755, 6704290]
};

export const translationsMocks: Record<string, string> = {
  'web.personaloffice.bonuses.timer.time.to.deposit': 'Time to deposit',
  'bonuses.countdownTimer.timeForActivity': 'Time for activity',
  'web.personaloffice.bonuses.timer.hurry.up.to.wager': 'Hurry up to wager',
  'web.personalOffice.bonuses.timeToActivate': 'Time to activate',
  'web.personaloffice.bonuses.timer.time.to.use': 'Time to use',
  'bonuses.bonusCard.freeSpins.details': 'Bonus details',
  'bonuses.bonusCard.riskFree.details': 'Bonus details',
  'bonuses.bonusCard.funds.details': 'Bonus details',
  'personaloffice.bonuses.bonusdetails.riskfree': 'Details',
  'web.personaloffice.bonuses.description': 'Description',
  'web.personaloffice.bonuses.bonus.amount': 'Bonus:',
  'web.personaloffice.bonuses.game': 'Game:',
  'bonuses.details.freeSpins': 'Free spins',
  'web.personaloffice.bonuses.free.spins': 'Free spins:',
  'web.personaloffice.bonuses.required.wager': 'Wagering amount:',
  'web.personalOffice.bonuses.wagerAmount': 'Wager:',
  'web.personalOffice.bonuses.servises': 'Services:',
  'web.personaloffice.bonuses.expiry.date': 'Expiry date:',
  'web.personaloffice.bonuses.expired.date': 'Expired date:',
  'web.personalOffice.bonuses.expiredDate': 'Expired:',
  'web.personaloffice.bonuses.complited': 'Completed:',
  'bonuses.details.completed': 'Completed:',
  'bonuses.details.canceled': 'Canceled:',
  'bonuses.details.bonusName': 'Bonus name:',
  'bonuses.details.jackpot.amount': 'Amount:',
  'bonuses.details.jackpot.received': 'Received:',
  'bonuses.details.jackpot.provider': 'Provider:',
  'bonuses.details.jackpot.expiryDate': 'Expiry date:',
  'bonuses.details.jackpot.game': 'Game:',
  'bonuses.details.jackpot.mini': 'Mini Jackpot',
  'bonuses.details.jackpot.minor': 'Minor Jackpot',
  'bonuses.details.jackpot.major': 'Major Jackpot',
  'bonuses.details.jackpot.mega': 'Mega Jackpot',
  'web.personaloffice.bonuses.bonus.amount.percent': '{0}% of deposit',
  'web.personaloffice.deposit.bonus.deposit.amount': 'Deposit:',
  'web.personaloffice.bonuses.potential.min.deposit': 'Min deposit:',
  'web.personaloffice.bonuses.potential.max.deposit': 'Max deposit:',
  'web.personaloffice.bonuses.deposit': 'Deposit:',
  'web.personaloffice.bonuses.min.deposit': 'Min deposit:',
  'web.personaloffice.bonuses.min.deposit.activate': 'Min deposit:',
  'web.personaloffice.bonuses.timer.time.to.accepts': 'Time to accept',
  'web.personaloffice.bonuses.cbb.timer.wagering':
    'Cashback will be calculated in',
  'web.personaloffice.bonuses.cbb.potential.cashback': 'Potential cashback:',
  'web.personaloffice.bonuses.cbb.available.cashback': 'Available cashback:',
  'web.personaloffice.bonuses.cashback.amount': 'Cashback amount:',
  'web.personaloffice.bonuses.cashback.interest': 'Cashback:',
  'web.personaloffice.deposit.bonus.maxcashback': 'Max bonus:',
  'web.personaloffice.bonuses.min.cashback.amount': 'Min cashback amount:',
  'web.personaloffice.bonuses.max.cashback.amount': 'Max cashback amount:',
  'web.personaloffice.bonuses.servises': 'Services:',
  'web.personaloffice.bonuses.bet.type.casino': 'Casino',
  'web.personaloffice.bonuses.bet.type.sports': 'Sports',
  'web.personaloffice.bonuses.bet.type.sportsCasino': 'Sports + Casino',
  'web.personaloffice.bonuses.bet.type.null': 'Error',
  'web.personaloffice.bonuses.timer.time.to.start': 'Time to deposit',
  'web.personaloffice.bonuses.status.available': 'Available',
  'web.personaloffice.bonuses.status.completed': 'Completed',
  'web.personaloffice.bonuses.status.expired': 'Expired',
  'web.personaloffice.bonuses.status.potential': 'Potential',
  'web.personaloffice.bonuses.status.wagering': 'Wagering',
  'web.personaloffice.bonuses.status.wasNotActivated': 'Expired',
  'web.personaloffice.bonuses.status.canceled': 'Canceled',
  'web.personaloffice.bonuses.status.new': 'New',
  'web.personaloffice.bonuses.status.inProgress': 'In progress',
  'web.personaloffice.bonuses.status.accepted': 'Accepted',
  'web.personaloffice.bonuses.status.offer': 'Offer',
  'web.personaloffice.bonuses.button.new': 'New',
  'web.personaloffice.bonuses.button.expired': 'Expired',
  'web.personaloffice.bonuses.button.deposit': 'Deposit',
  'web.personaloffice.bonuses.button.start': 'Start',
  'web.personaloffice.bonuses.button.resume': 'Continue',
  'web.personaloffice.bonuses.button.accept': 'Accept',
  'web.personaloffice.bonuses.button.placeBet': 'Place bet',
  'web.personaloffice.bonuses.button.play': 'Play',
  'web.personaloffice.bonuses.button.wager': 'Wager',
  'web.personaloffice.bonuses.timer.days': 'days',
  'web.personaloffice.bonuses.timer.hours': 'hours',
  'web.personaloffice.bonuses.timer.minutes': 'minutes',
  'web.personaloffice.bonuses.timer.seconds': 'seconds'
};
