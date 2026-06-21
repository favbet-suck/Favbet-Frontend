import type { DateTime } from 'luxon';
import { getZeroTimeDateNow } from '@namespace/i18n';
import { DATE_RANGE_FILTER_VALUE, FILTER_ALL_VALUE } from '../../../constants';

type DefaultDateRange = {
  startDateProp?: DateTime | null;
  endDateProp?: DateTime | null;
};

export const getDateOptionIdDates = (
  dateOptionId?: string,
  { startDateProp, endDateProp }: DefaultDateRange = {}
) => {
  if (!dateOptionId || dateOptionId === DATE_RANGE_FILTER_VALUE) {
    return { startDate: startDateProp, endDate: endDateProp };
  }

  const dateOptionNum = parseInt(dateOptionId, 10);

  if (Number.isNaN(dateOptionNum) && dateOptionId !== FILTER_ALL_VALUE) {
    return { startDate: startDateProp, endDate: endDateProp };
  }

  const endDate = getZeroTimeDateNow().plus({ days: 1 });
  const range = dateOptionId === FILTER_ALL_VALUE ? 10000 : dateOptionNum;

  const startDate = endDate.minus({ days: range });

  return { startDate, endDate };
};
