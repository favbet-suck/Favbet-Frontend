import type { FilterData } from '../store/types';
import { wasDateChanged } from './countChanges';

export const hasChanges = (data: FilterData, baseData: FilterData) => {
  for (const key of Object.keys(baseData)) {
    if (Object.hasOwn(data, key)) {
      if (key === 'startDate' || key === 'endDate') {
        if (wasDateChanged(data[key], baseData[key])) {
          return true;
        }
      } else if (data[key] !== baseData[key]) {
        return true;
      }
    }
  }

  return false;
};

/**
 * Problem of not filtering data is that we have different amount of keys
 * applied
 * {
    "dateOptionId": "dtRange",
    "serviceId": "all",
    "gameId": "all"
  }
    current
    {
    "dateOptionId": "dtRange",
    "serviceId": "all",
    "gameId": "all",
    "startDate": "2025-11-13T00:00:00.000+02:00",
    "endDate": "2025-11-29T00:00:00.000+02:00"
}

when we change start date and end date function has changes returning false but expected in my case its true
 */
