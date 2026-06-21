import { renderHook } from '@testing-library/react';
import { DateTime } from 'luxon';
import {
  ALL_FILTER_VALUE,
  DATE_FILTER_CMS_VALUES,
  NEXT_MORNING_FILTER
} from '../../constants';
import { useFetchEventsFilter } from './index';

jest.mock('@namespace/cms', () => ({
  useSportsSettings: () => ({
    timeRangeForAllPeriodByEvents: 120 // Assume timeRangeForAllPeriodByEvents is 120 minutes
  })
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key),
    f: {
      getFormats: jest.fn(() => ({ API: 'yyyy-MM-dd' })),
      getDateTime: jest.fn(() => ({
        offset: 2,
        startOf: jest.fn(() => ({
          minus: jest.fn(() => ({ toFormat: jest.fn(() => '2025-01-01') }))
        })),
        plus: jest.fn(() => ({ toFormat: jest.fn(() => '2025-01-02') }))
      }))
    }
  })
}));

describe('useFetchEventsFilter', () => {
  it('returns timeRange and tzDiff when ALL_FILTER_VALUE is true', () => {
    const filter = { [ALL_FILTER_VALUE]: true };
    const { result } = renderHook(() => useFetchEventsFilter(filter));

    expect(result.current).toEqual({
      timeRange: 120,
      tzDiff: 120 // 2 hours offset in minutes
    });
  });

  it('returns timeRange and tzDiff when HOURS filter is provided', () => {
    const filter = { [DATE_FILTER_CMS_VALUES.HOURS]: 60 };
    const { result } = renderHook(() => useFetchEventsFilter(filter));

    expect(result.current).toEqual({
      timeRange: 60,
      tzDiff: 120 // 2 hours offset in minutes
    });
  });

  it('returns timeRange and tzDiff for NEXT_MORNING_FILTER', () => {
    const filter = { [NEXT_MORNING_FILTER]: true };

    const now = DateTime.local();
    const nextMorning = now.plus({ days: 1 }).set({ hour: 9, minute: 0 });
    // @ts-expect-error todo: make datetime numbers
    const timeToNextDate = Math.round((nextMorning - now) / 1000 / 60);

    const { result } = renderHook(() => useFetchEventsFilter(filter));

    expect(result.current).toEqual({
      timeRange: timeToNextDate,
      tzDiff: 120 // 2 hours offset in minutes
    });
  });

  it('returns date and tzDiff when DAYS filter is provided', () => {
    const filter = { [DATE_FILTER_CMS_VALUES.DAYS]: '2023-12-25' };
    const { result } = renderHook(() => useFetchEventsFilter(filter));

    expect(result.current).toEqual({
      date: '2023-12-25',
      tzDiff: 120 // 2 hours offset in minutes
    });
  });

  it('returns null when no relevant filter is provided', () => {
    const filter = { UNKNOWN_FILTER: true };
    const { result } = renderHook(() => useFetchEventsFilter(filter));

    expect(result.current).toBeNull();
  });
});
