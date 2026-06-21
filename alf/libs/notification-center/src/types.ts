import type { DateTime } from 'luxon';

export type FilterData = {
  category: string;
  status: string;
  dateOptionId?: string;
  startDate?: DateTime | null;
  endDate?: DateTime | null;
};

export type FilterCategory = { value: string; label: string }[];
