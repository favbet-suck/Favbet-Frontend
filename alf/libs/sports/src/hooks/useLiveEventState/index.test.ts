import { renderHook } from '@testing-library/react';
import * as store from '../../store';
import { useEventFields } from '../../store';
import type { EventId } from '../../store/types';
import { useLiveEventState } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: jest.fn((key: string) => key),
    f: {
      getFormats: jest.fn(() => ({
        RESULTS_DATE: 'dd/MM/yyyy HH:mm',
        EVENTS_LINE_TIME: 'HH:mm'
      })),
      getDateTime: jest.fn(() => ({
        toFormat: jest.fn((format: string) => `formatted_date:${format}`)
      }))
    }
  })
}));

jest.mock('../../store', () => ({
  useEventFields: jest.fn(({ eventId }: { eventId: EventId }) => {
    if (eventId === 1) {
      return {
        eventResultShortName: 'Short Name',
        eventResultName: 'Event Name',
        canceled: false,
        finished: false,
        inprogress: false,
        eventResultId: 123,
        eventDt: 1698672000
      };
    }

    return {};
  }),
  useIsSummariesScoreboard: jest.fn((eventId: EventId) => ({
    isSummariesScoreboard: eventId === 1
  }))
}));

describe('useLiveEventState', () => {
  it('returns formatted eventTime and labelText for a valid event', () => {
    const { result } = renderHook(() => useLiveEventState(1, true));

    expect(result.current).toEqual({
      emptyStateText: '',
      labelText: 'Event Name',
      eventTime: 'formatted_date:dd/MM/yyyy HH:mm'
    });
  });

  it('returns emptyStateText as "canceled" if the event is canceled', () => {
    jest.spyOn(store, 'useEventFields').mockReturnValueOnce({
      eventResultShortName: '',
      eventResultName: '',
      canceled: true,
      finished: false,
      inprogress: false,
      eventResultId: null,
      eventDt: 42241589
    } as ReturnType<typeof useEventFields>);

    const { result } = renderHook(() => useLiveEventState(2, false));

    expect(result.current).toEqual({
      emptyStateText: 'sportsbook.emptyState.canceled',
      labelText: '',
      eventTime: 'formatted_date:HH:mm'
    });
  });

  it('returns emptyStateText as "finished" if the event is finished', () => {
    jest.spyOn(store, 'useEventFields').mockReturnValueOnce({
      eventResultShortName: '',
      eventResultName: '',
      canceled: false,
      finished: true,
      inprogress: false,
      eventResultId: null,
      eventDt: 42241589
    } as ReturnType<typeof useEventFields>);

    const { result } = renderHook(() => useLiveEventState(3, false));

    expect(result.current).toEqual({
      emptyStateText: 'sportsbook.emptyState.finished',
      labelText: '',
      eventTime: 'formatted_date:HH:mm'
    });
  });

  it('returns emptyStateText as "in progress" if the event is in progress', () => {
    jest.spyOn(store, 'useEventFields').mockReturnValueOnce({
      eventResultShortName: '',
      eventResultName: '',
      canceled: false,
      finished: false,
      inprogress: true,
      eventResultId: null,
      eventDt: 42241589
    } as ReturnType<typeof useEventFields>);

    const { result } = renderHook(() => useLiveEventState(4, false));

    expect(result.current).toEqual({
      emptyStateText: 'sportsbook.emptyState.inprogress.startingNow',
      labelText: '',
      eventTime: 'formatted_date:HH:mm'
    });
  });

  it('returns default short name for non-summaries result', () => {
    jest.spyOn(store, 'useEventFields').mockReturnValueOnce({
      eventResultShortName: 'Default Short Name',
      eventResultName: 'Default Name',
      canceled: false,
      finished: false,
      inprogress: false,
      eventResultId: 999,
      eventDt: 1698672000
    } as ReturnType<typeof useEventFields>);
    jest.spyOn(store, 'useIsSummariesScoreboard').mockReturnValueOnce({
      isSummariesScoreboard: false,
      isWinnerScoreboard: false,
      isPlacesScoreboard: false
    });

    const { result } = renderHook(() => useLiveEventState(5, false));

    expect(result.current).toEqual({
      emptyStateText: '',
      labelText: 'Default Short Name',
      eventTime: 'formatted_date:HH:mm'
    });
  });

  it('returns empty strings for invalid eventId', () => {
    const { result } = renderHook(() => useLiveEventState(NaN, false));

    expect(result.current).toEqual({
      emptyStateText: '',
      labelText: undefined,
      eventTime: ''
    });
  });
});
