import { BONUS_STATE_TYPES } from '../../../../constants';
import { GroupType } from '../../types';

export const bonusTypesToCountersData = (
  types: GroupType[],
  counterValues: (number[] | number)[]
): Record<string, number> => {
  return types.reduce<Record<string, number>>((acc, i, idx) => {
    const key = typeof i === 'object' ? i.types : i;
    const value = counterValues[idx];

    if (typeof i === 'object' && 'types' in i) {
      if (!Array.isArray(value)) {
        return acc;
      }

      return {
        ...acc,
        ...bonusTypesToCountersData(i.types, value)
      };
    }

    if (typeof key === 'string') {
      return {
        ...acc,
        [BONUS_STATE_TYPES[key]]: Number(value)
      };
    }

    return acc;
  }, {});
};
