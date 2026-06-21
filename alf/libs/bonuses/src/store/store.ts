import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { BFF_BONUS_SECTIONS } from '../constants';
import { BonusesStateType } from '../types';

// bs is abbreviation of bonus system
export const initialState: BonusesStateType = {
  crmWagerBonuses: [],
  bsWagerBonus: {},
  bsDepositBonuses: [],
  bsWithdrawBonuses: [],
  bonusDetails: {},
  bonusTemplatesImages: {},
  isBonusTemplatesImagesLoaded: false,
  isUpdateFreeSpinBonusList: false,
  isUpdateFundsBonusList: false,
  jackpotsWinsBonuses: [],
  convertationConfig: {},
  bffBonuses: {
    data: {},
    sections: {
      [BFF_BONUS_SECTIONS.ALL]: {
        ids: [],
        isNextPageExist: false
      },
      [BFF_BONUS_SECTIONS.FUNDS]: {
        ids: [],
        isNextPageExist: false
      },
      [BFF_BONUS_SECTIONS.FREE_SPINS]: {
        ids: [],
        isNextPageExist: false
      },
      [BFF_BONUS_SECTIONS.RISK_FREE]: {
        ids: [],
        isNextPageExist: false
      }
    }
  },
  bffBonusesHistory: {
    data: {},
    sections: {
      [BFF_BONUS_SECTIONS.ALL]: {
        ids: [],
        isNextPageExist: false
      },
      [BFF_BONUS_SECTIONS.FUNDS]: {
        ids: [],
        isNextPageExist: false
      },
      [BFF_BONUS_SECTIONS.FREE_SPINS]: {
        ids: [],
        isNextPageExist: false
      },
      [BFF_BONUS_SECTIONS.RISK_FREE]: {
        ids: [],
        isNextPageExist: false
      }
    }
  },
  crmFundsBonuses: {
    data: {},
    ids: [],
    totalCount: 0
  },
  crmFundsBonusesHistory: {
    data: {},
    ids: [],
    totalCount: 0
  },
  bsBonuses: {
    data: {},
    ids: [],
    totalCount: 0
  },
  bsBonusesHistory: {
    data: {},
    ids: [],
    totalCount: 0
  },
  freeSpinBonuses: {
    data: {},
    ids: [],
    totalCount: 0
  },
  freeSpinBonusesHistory: {
    data: {},
    ids: [],
    totalCount: 0
  },
  riskFreeBonuses: {
    data: {},
    ids: [],
    totalCount: 0
  },
  riskFreeBonusesHistory: {
    data: {},
    ids: [],
    totalCount: 0
  }
};

export const useBonusesStore = createHookStore(
  STORE_NAMES.BONUSES,
  initialState
);
