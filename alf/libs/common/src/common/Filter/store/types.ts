import type { DateTime } from 'luxon';
import type { DATE_KEYS } from '../constants';

type DATE_KEYS_TYPE = (typeof DATE_KEYS)[number];

export type DateRangeValue = {
  dateOptionId?: string;
} & {
  [key in DATE_KEYS_TYPE]?: DateTime | null;
};

export type FilterData = DateRangeValue & {
  [key in string]: key extends keyof DateRangeValue
    ? DateRangeValue[key]
    : string;
};

export type FiltersState = {
  currentFilterData: FilterData;
  appliedFilterData: FilterData;
  changesCountFromInitial: number;
  isChangedSinceApplied: boolean;
};
