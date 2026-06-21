import { getDateOptionIdDates } from '@namespace/common';
import type { FilterData } from '../../types';

export const prepareFilterForRequest = (filter: FilterData) => {
  const {
    startDate: startDateProp,
    endDate: endDateProp,
    dateOptionId,
    category,
    status
  } = filter;
  const { startDate, endDate } = getDateOptionIdDates(dateOptionId, {
    startDateProp,
    endDateProp
  });

  return {
    category,
    status,
    date_range: {
      from: startDate.toUTC().toSeconds(),
      to: endDate.toUTC().toSeconds()
    }
  };
};
