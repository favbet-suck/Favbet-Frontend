import { getOutputBetType } from '@namespace/bonuses';

const SPORT_BONUS_FIELDS = {
  SPORTS: 'sports',
  SPORTSBOOK: 'sportsbook',
  CRM_RISK_FREE: 'crm_risk_free'
};

const BONUS_TYPES = {
  SPORTS: 'sports',
  CASINO: 'casino'
};

export const getBonusType = (bonus) => {
  if (
    getOutputBetType(bonus.outputBetType) === BONUS_TYPES.SPORTS ||
    (bonus.bonusServiceBetType?.length === 1 &&
      bonus.bonusServiceBetType[0] === SPORT_BONUS_FIELDS.SPORTSBOOK) ||
    (bonus.sportsbookType?.length || 0) > 0 ||
    bonus.sportsbookMinOdd ||
    bonus.typeCheckingBonusType === SPORT_BONUS_FIELDS.CRM_RISK_FREE
  ) {
    return BONUS_TYPES.SPORTS;
  }

  return BONUS_TYPES.CASINO;
};
