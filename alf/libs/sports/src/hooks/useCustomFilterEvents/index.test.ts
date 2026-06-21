import { act, renderHook, waitFor } from '@testing-library/react';
import { getEventsBySports } from '../../api';
import { sportsbookActions, useSportsbookStore } from '../../store';
import { useCustomFilterEvents } from './index';

jest.mock('../../api');

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  sportsbookActions: {
    ADD_EVENTS: jest.fn(),
    SET_EVENTS: jest.fn()
  },
  useSportsbookStore: jest.fn()
}));

jest.mock('../useFetchEventsFilter');

describe('useCustomFilterEvents', () => {
  const lineKey = 'testLine';
  const filter = {};
  const sportId = 1;
  const categoryId = 0;
  const tournamentsIds: number[] = [];
  const mockLines = { [lineKey]: { initialEventsLimit: 10, offset: 0 } };
  const mockedFetchEventsResponse = { result: [[{ id: 1 }, { id: 2 }]] };

  beforeEach(() => {
    (useSportsbookStore as unknown as jest.Mock).mockReturnValue(mockLines);
    (getEventsBySports as jest.Mock).mockResolvedValue(
      mockedFetchEventsResponse
    );
  });

  it('should load events on filterValue change after first render', async () => {
    const { result } = renderHook(() =>
      useCustomFilterEvents({
        lineKey,
        sportId,
        categoryId,
        tournamentsIds,
        filter
      })
    );

    expect(result.current.isEventsLoading).toBe(true);
    await waitFor(() => {
      expect(sportsbookActions.SET_EVENTS).toHaveBeenCalledWith({
        initialEventsLimit: undefined,
        events: mockedFetchEventsResponse.result[0],
        lineKey,
        limit: mockLines[lineKey].initialEventsLimit,
        dateFilterValue: undefined
      });
    });
  });

  it('should load more events when loadMoreEvents is called', async () => {
    const { result } = renderHook(() =>
      useCustomFilterEvents({
        lineKey,
        sportId,
        categoryId,
        tournamentsIds,
        filter
      })
    );

    await act(async () => {
      await result.current.loadMoreEvents();
    });

    expect(result.current.isLoadingMore).toBe(false);
    expect(sportsbookActions.ADD_EVENTS).toHaveBeenCalledWith({
      events: mockedFetchEventsResponse.result[0],
      lineKey,
      limit: expect.any(Number)
    });
  });

  it('should set isLoadingMore to true while loading more events', async () => {
    (getEventsBySports as jest.Mock).mockImplementation(
      () =>
        new Promise((resolve) =>
          setTimeout(() => resolve(mockedFetchEventsResponse), 100)
        )
    );

    const { result } = renderHook(() =>
      useCustomFilterEvents({
        lineKey,
        sportId,
        categoryId,
        tournamentsIds,
        filter
      })
    );

    act(() => {
      result.current.loadMoreEvents();
    });

    expect(result.current.isLoadingMore).toBe(true);
  });
});
