import { DATE_RANGE_FILTER_VALUE } from '../../../constants';
import type { FilterData } from '../store/types';

export const isFilterValid = (filterData: FilterData) => {
  const { dateOptionId, startDate, endDate } = filterData;

  if (
    dateOptionId === DATE_RANGE_FILTER_VALUE &&
    (!startDate || !startDate.isValid || !endDate || !endDate.isValid)
  ) {
    return false;
  }

  return true;
};
