import { getZeroTimeDateNow } from '@namespace/i18n';
import type { DateRangeValue } from '../../../../Filter/store/types';

export const getInitialDatesForDateRange = (
  filterData: DateRangeValue,
  dateOptionId?: string
) => {
  let { startDate, endDate } = filterData;

  if (startDate && endDate) {
    endDate = endDate.minus({ days: 1 });
  } else {
    const range = (dateOptionId && parseInt(dateOptionId, 10)) || 1;

    endDate = getZeroTimeDateNow();
    startDate = endDate.minus({ days: range - 1 });
  }

  return { startDate, endDate };
};
