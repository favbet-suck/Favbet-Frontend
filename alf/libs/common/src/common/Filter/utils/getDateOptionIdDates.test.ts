import { DateTime } from 'luxon';
import { getZeroTimeDateNow } from '@namespace/i18n';
import { getDateOptionIdDates } from './getDateOptionIdDates';

jest.mock('@namespace/i18n', () => ({
  getZeroTimeDateNow: jest.fn()
}));

const getZeroTimeDateNowMock = getZeroTimeDateNow as jest.Mock;

const DEFAULT_RANGE = {
  startDateProp: DateTime.fromISO('2024-12-23'),
  endDateProp: DateTime.fromISO('2025-01-02')
};

const returnedRange = {
  startDate: DEFAULT_RANGE.startDateProp,
  endDate: DEFAULT_RANGE.endDateProp
};

describe('getDateOptionIdDates', () => {
  beforeEach(() => {
    getZeroTimeDateNowMock.mockReset();
  });

  it('should return default range when dateOptionId is DATE_RANGE_FILTER_VALUE', () => {
    const result = getDateOptionIdDates('dtRange', DEFAULT_RANGE);
    expect(result).toEqual(returnedRange);
  });

  it('should return default range when dateOptionId cannot be parsed as a number', () => {
    const result = getDateOptionIdDates('invalid', DEFAULT_RANGE);
    expect(result).toEqual(returnedRange);
  });

  it('should return empty range if default is not provided but should be returned', () => {
    const result = getDateOptionIdDates('invalid');
    expect(result).toEqual({});
  });

  it('should return correct startDate and endDate for valid dateOptionId', () => {
    getZeroTimeDateNowMock.mockReturnValue(DateTime.fromISO('2025-01-01'));
    const { startDate, endDate } = getDateOptionIdDates('10')!;

    expect(startDate).toEqual(DateTime.fromISO('2024-12-23'));
    expect(endDate).toEqual(DateTime.fromISO('2025-01-02'));
  });

  it('should return correct startDate and endDate for FILTER_ALL_VALUE', () => {
    getZeroTimeDateNowMock.mockReturnValue(DateTime.fromISO('2025-01-01'));
    const { startDate, endDate } = getDateOptionIdDates('all')!;

    expect(startDate).toEqual(DateTime.fromISO('1997-08-17'));
    expect(endDate).toEqual(DateTime.fromISO('2025-01-02'));
  });
});
