import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES
} from '../../../../constants';
import { GroupType } from '../../types';

export const groupTypes = (items: string[]) => {
  const accountingBonusesTypesValues = Object.values(ACCOUNTING_BONUS_TYPES);
  const accountingBonusesTypes = items.filter((bonusType) =>
    accountingBonusesTypesValues.includes(bonusType)
  );
  const hasJackpot = items.includes(OTHER_BONUS_TYPES.JACKPOT_WINS);
  const hasBonusSystem = items.includes(BONUS_SYSTEM_BONUS_TYPE);

  const result = (
    items.includes(OTHER_BONUS_TYPES.ALL_TYPES_BONUSES)
      ? [
          OTHER_BONUS_TYPES.ALL_TYPES_BONUSES,
          hasJackpot ? OTHER_BONUS_TYPES.JACKPOT_WINS : null
        ]
      : [
          accountingBonusesTypes.length
            ? {
                value: 'ACCOUNTING_BONUS_TYPES',
                types: accountingBonusesTypes
              }
            : null,
          hasJackpot ? OTHER_BONUS_TYPES.JACKPOT_WINS : null,
          hasBonusSystem ? BONUS_SYSTEM_BONUS_TYPE : null
        ]
  ).filter((item): item is GroupType => item !== null);

  return result;
};
