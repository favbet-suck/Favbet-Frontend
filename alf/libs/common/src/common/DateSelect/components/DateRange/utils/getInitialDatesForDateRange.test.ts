import { DateTime } from 'luxon';
import * as i18nModule from '@namespace/i18n';
import type { DateRangeValue } from '../../../../Filter/store/types';
import { getInitialDatesForDateRange } from './getInitialDatesForDateRange';

jest.mock('@namespace/i18n', () => ({
  getZeroTimeDateNow: jest.fn()
}));

describe('getInitialDatesForDateRange', () => {
  const mockedNow = DateTime.fromISO('2024-06-01T00:00:00.000Z');

  beforeEach(() => {
    (i18nModule.getZeroTimeDateNow as jest.Mock).mockReturnValue(mockedNow);
  });

  it('returns dates from filterData with endDate minus 1 day', () => {
    const input = {
      startDate: DateTime.fromISO('2024-05-01'),
      endDate: DateTime.fromISO('2024-05-10')
    };

    const expected = {
      startDate: input.startDate,
      endDate: input.endDate.minus({ days: 1 })
    };

    const result = getInitialDatesForDateRange(input);

    expect(result).toEqual(expected);
  });

  it('calculates start and end dates from dateOptionId', () => {
    const input: DateRangeValue = {};
    const dateOptionId = '3'; // interpreted as 3 days

    const expectedEndDate = mockedNow;
    const expectedStartDate = mockedNow.minus({ days: 2 }); // 3 - 1

    const result = getInitialDatesForDateRange(input, dateOptionId);

    expect(result).toEqual({
      startDate: expectedStartDate,
      endDate: expectedEndDate
    });
  });

  it('defaults to 1-day range when no dateOptionId is given', () => {
    const input: DateRangeValue = {};

    const expectedEndDate = mockedNow;
    const expectedStartDate = mockedNow.minus({ days: 0 });

    const result = getInitialDatesForDateRange(input);

    expect(result).toEqual({
      startDate: expectedStartDate,
      endDate: expectedEndDate
    });
  });

  it('defaults to 1-day range when dateOptionId is invalid', () => {
    const input: DateRangeValue = { dateOptionId: 'invalid' };

    const expectedEndDate = mockedNow;
    const expectedStartDate = mockedNow.minus({ days: 0 });

    const result = getInitialDatesForDateRange(input);

    expect(result).toEqual({
      startDate: expectedStartDate,
      endDate: expectedEndDate
    });
  });
});
