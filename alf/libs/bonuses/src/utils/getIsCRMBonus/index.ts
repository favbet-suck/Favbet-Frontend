import { BONUS_SLIDER_BONUS_TYPES } from '../../constants';
import {
  NormalizedBsBonusType,
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType,
  NormalizedCrmRiskFreeBonusType
} from '../../types';

export const getIsCRMBonus = (
  bonus:
    | NormalizedBsBonusType
    | NormalizedCrmFundsBonusType
    | NormalizedCrmRiskFreeBonusType
    | NormalizedCrmFreeSpinBonusType
) =>
  bonus.type === BONUS_SLIDER_BONUS_TYPES.FREE_SPIN ||
  bonus.type === BONUS_SLIDER_BONUS_TYPES.CASHBACK ||
  bonus.type === BONUS_SLIDER_BONUS_TYPES.FUNDS;
