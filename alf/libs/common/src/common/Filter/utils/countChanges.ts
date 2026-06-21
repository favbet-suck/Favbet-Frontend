import type { DateTime } from 'luxon';
import type { FilterData } from '../store/types';

export const wasDateChanged = (
  curDate: DateTime | undefined | null,
  baseDate: DateTime | undefined | null
) => {
  return curDate?.toMillis?.() !== baseDate?.toMillis?.();
};

export const countChanges = (data: FilterData, baseData: FilterData) =>
  Object.keys(baseData).reduce((acc, key) => {
    if (Object.hasOwn(data, key)) {
      if (key === 'startDate' || key === 'endDate') {
        return wasDateChanged(data[key], baseData[key]) ? acc + 1 : acc;
      }
      if (data[key] !== baseData[key]) {
        return acc + 1;
      }
    }
    return acc;
  }, 0);
