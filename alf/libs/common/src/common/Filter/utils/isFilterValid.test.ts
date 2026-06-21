import { DateTime } from 'luxon';
import { DATE_RANGE_FILTER_VALUE } from '../../../constants';
import type { FilterData } from '../store/types';
import { isFilterValid } from './isFilterValid';

describe('isFilterValid', () => {
  it('returns true when dateOptionId is not DATE_RANGE_FILTER_VALUE', () => {
    const input = {
      dateOptionId: 'other',
      startDate: undefined,
      endDate: undefined
    } as FilterData;

    const result = isFilterValid(input);

    expect(result).toBe(true);
  });

  it('returns false when dateOptionId is DATE_RANGE_FILTER_VALUE and startDate is missing', () => {
    const input = {
      dateOptionId: DATE_RANGE_FILTER_VALUE,
      endDate: DateTime.now()
    } as FilterData;

    const result = isFilterValid(input);

    expect(result).toBe(false);
  });

  it('returns false when dateOptionId is DATE_RANGE_FILTER_VALUE and endDate is missing', () => {
    const input = {
      dateOptionId: DATE_RANGE_FILTER_VALUE,
      startDate: DateTime.now()
    } as FilterData;

    const result = isFilterValid(input);

    expect(result).toBe(false);
  });

  it('returns false when startDate or endDate is invalid', () => {
    const invalidDate = DateTime.invalid('reason');

    const input = {
      dateOptionId: DATE_RANGE_FILTER_VALUE,
      startDate: invalidDate,
      endDate: DateTime.now()
    } as FilterData;

    const result = isFilterValid(input);

    expect(result).toBe(false);
  });

  it('returns true when dateOptionId is DATE_RANGE_FILTER_VALUE and both dates are valid', () => {
    const input = {
      dateOptionId: DATE_RANGE_FILTER_VALUE,
      startDate: DateTime.fromISO('2024-06-01'),
      endDate: DateTime.fromISO('2024-06-05')
    } as FilterData;

    const result = isFilterValid(input);

    expect(result).toBe(true);
  });
});
