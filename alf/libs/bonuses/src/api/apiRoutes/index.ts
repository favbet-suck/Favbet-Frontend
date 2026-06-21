import { ENDPOINTS } from '@namespace/endpoints';

const { BONUSES } = ENDPOINTS;

export default {
  getBonusList: BONUSES.LIST,
  getFreespinList: BONUSES.FREESPIN_LIST,
  getRiskfreeList: BONUSES.RISKFREE_LIST,
  getBonusCount: BONUSES.BONUS_COUNT,
  getFreespinCount: BONUSES.FREESPIN_COUNT,
  getRiskfreeCount: BONUSES.RISKFREE_COUNT,
  getFundsBonusDetails: BONUSES.FUNDS_BONUS_DETAILS,
  getFreespinBonusDetails: BONUSES.FREESPIN_BONUS_DETAILS,
  getRiskFreeBonusDetails: BONUSES.RISK_FREE_BONUS_DETAILS,
  getFreespinGames: BONUSES.FREESPIN_GAMES,
  crmAcceptBonus: BONUSES.ACCEPT_BONUS,
  crmAcceptFreespin: BONUSES.ACCEPT_FREESPIN,
  crmAcceptRiskfree: BONUSES.ACCEPT_RISKFREE,
  crmAcceptWager: BONUSES.ACCEPT_WAGER,
  crmAcceptAWS: BONUSES.ACCEPT_AWS,
  crmAnyBonusCount: BONUSES.ANY_BONUS_COUNT,
  setUserPromoCode: BONUSES.SET_USER_PROMO_CODE
} as const;
