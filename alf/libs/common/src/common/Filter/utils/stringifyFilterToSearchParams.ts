import { DateTime } from 'luxon';
import type { FilterData } from '../store/types';

export const stringifyFilterToSearchParams = (data: FilterData): string => {
  const urlParams = new URLSearchParams();

  for (const [key, value] of Object.entries(data)) {
    let strVal: string | null;

    if (value instanceof DateTime) {
      strVal = value.toUTC().toISO();
    } else {
      strVal = value;
    }

    if (strVal) {
      urlParams.set(key, strVal);
    }
  }

  return urlParams.toString();
};
