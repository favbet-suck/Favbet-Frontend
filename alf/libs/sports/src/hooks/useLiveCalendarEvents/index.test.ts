import { act, renderHook } from '@testing-library/react';
import { DateTime } from 'luxon';
import * as api from '../../api/getLiveCalendarEvents';
import { TIME_FILTER_DATA } from '../../components/LiveCalendar/constants';
import { getStartEndTime } from '../../components/LiveCalendar/utils/getStartEndTime';
import { normalizeEvents } from '../../components/LiveCalendar/utils/normalizeEvents';
import { useLiveCalendarEvents } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    language: 'en',
    f: {
      getDateTime: jest.fn(() =>
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        require('luxon').DateTime.fromISO('2025-01-01')
      )
    },
    timezone: 'UTC'
  }))
}));

const mockResponse = {
  elements: [{ eventId: 1 }],
  sports: [{ id: 1 }],
  info: { moreEvents: true }
};
jest.mock('../../api/getLiveCalendarEvents', () => ({
  getLiveCalendarEvents: jest.fn().mockResolvedValue(mockResponse)
}));
jest.mock('../../components/LiveCalendar/utils/normalizeEvents', () => ({
  normalizeEvents: jest.fn()
}));

describe('useLiveCalendarEvents', () => {
  it('should initialize with default values', () => {
    const { result } = renderHook(() => useLiveCalendarEvents());
    const {
      isEventsLoading,
      sportsList,
      date,
      selectedHours,
      selectedSports,
      isOnlyWithVideo
    } = result.current;

    expect(isEventsLoading).toBe(true);
    expect(sportsList).toEqual([]);
    expect(date).toBeDefined();
    expect(selectedHours).toEqual(TIME_FILTER_DATA[0]);
    expect(selectedSports).toEqual([]);
    expect(isOnlyWithVideo).toBe(false);
  });

  it('should reset filters to default values', () => {
    const { result } = renderHook(() => useLiveCalendarEvents());

    act(() => {
      result.current.resetFilters();
    });

    expect(result.current.selectedHours).toEqual(TIME_FILTER_DATA[0]);
    expect(result.current.selectedSports).toEqual([]);
    expect(result.current.isOnlyWithVideo).toBe(false);
  });

  it('should set the selected date and reset related filters when selectDay is called', () => {
    const { result } = renderHook(() => useLiveCalendarEvents());
    const newDate = DateTime.fromISO('2025-01-01');

    act(() => {
      result.current.selectDay(newDate);
    });

    expect(result.current.date).toBe(newDate);
    expect(result.current.selectedHours).toEqual(TIME_FILTER_DATA[0]);
    expect(result.current.selectedSports).toEqual([]);
  });

  it('should update selected hours and reset offset when selectHours is called', () => {
    const { result } = renderHook(() => useLiveCalendarEvents());
    const newHours = { title: 'Evening', value: '18:00-00:00' };

    act(() => {
      result.current.selectHours(newHours);
    });

    expect(result.current.selectedHours).toEqual(newHours);
  });

  it('should update selected sports and reset offset when selectSport is called', () => {
    const { result } = renderHook(() => useLiveCalendarEvents());
    const newSports = [{ sportId: 1 }, { sportId: 2 }];

    act(() => {
      result.current.selectSport({ value: newSports });
    });

    expect(result.current.selectedSports).toEqual(newSports);
  });

  it('should toggle isOnlyWithVideo and reset offset when setIsOnlyWithVideo is called', () => {
    const { result } = renderHook(() => useLiveCalendarEvents());

    act(() => {
      result.current.setIsOnlyWithVideo(true);
    });

    expect(result.current.isOnlyWithVideo).toBe(true);
  });

  it('should load events data on dependencies change', async () => {
    const normalizedEvents = [{ eventId: 1, name: 'Test Event' }];
    (normalizeEvents as jest.Mock).mockReturnValue(normalizedEvents);

    const { result } = renderHook(() => useLiveCalendarEvents());

    const { startTime, endTime } = getStartEndTime(
      result.current.selectedHours.value
    );
    expect(api.getLiveCalendarEvents).toHaveBeenCalledWith({
      lang: 'en',
      timezone: 'UTC',
      offset: 0,
      startTime: `2025-01-01 ${startTime}`,
      endTime: `2025-01-01 ${endTime}`,
      sports: [],
      isOnlyWithVideo: false
    });
  });
});
