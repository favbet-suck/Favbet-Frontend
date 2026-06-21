import { renderHook, waitFor } from '@testing-library/react';
import { getEventsBySports } from '../../api';
import { sportsbookActions, useSportsbookStore } from '../../store';
import { useAdvFilterStore } from '../../storeAdvFilter';
import { useFetchEventsFilter } from '../useFetchEventsFilter';
import { useCustomFilterGroups } from './index';
import { getEventsRequestParams } from './utils';

jest.mock('../../storeAdvFilter');

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  sportsbookActions: {
    SET_EVENTS: jest.fn()
  },
  useSportsbookStore: {
    getState: jest.fn()
  }
}));

jest.mock('../useFetchEventsFilter', () => ({
  useFetchEventsFilter: jest.fn()
}));

jest.mock('../../api');

jest.mock('./utils', () => ({
  getEventsRequestParams: jest.fn()
}));

describe('useCustomFilterGroups', () => {
  it('returns initial state when stores are empty', () => {
    (useSportsbookStore.getState as jest.Mock).mockReturnValue({});
    (useFetchEventsFilter as jest.Mock).mockReturnValue(null);

    const { result } = renderHook(() =>
      useCustomFilterGroups({ filter: { test: 'test' } })
    );

    expect(result.current.isGroupsLoaded).toBe(false);
    expect(result.current.groupsData).toEqual([]);
  });

  it('loads and sets groupsData when advFilter and advFilterSportsById are available', async () => {
    (useAdvFilterStore as unknown as jest.Mock).mockImplementation((key) => {
      if (key === 'advFilter') {
        return 'mockFilter';
      }
      if (key === 'advFilterSportsById') {
        return 'mockSport';
      }
      return {};
    });

    (useSportsbookStore.getState as jest.Mock).mockReturnValue({
      lines: { lineKey1: { isCached: false }, lineKey2: { isCached: false } }
    });

    (useFetchEventsFilter as jest.Mock).mockReturnValue('mockFilterValue');
    (getEventsRequestParams as jest.Mock).mockReturnValue([
      {
        requestData: { limit: 10 },
        additionalData: {
          lineKey: 'lineKey1',
          sportId: 1,
          sportName: 'Sport 1'
        }
      }
    ]);

    (getEventsBySports as jest.Mock).mockResolvedValue({
      result: [{ id: 1, name: 'mockEvent' }]
    });

    const { result } = renderHook(() =>
      useCustomFilterGroups({ filter: { mockFilter: 'mockFilter' } })
    );

    await waitFor(() => {
      expect(sportsbookActions.SET_EVENTS).toHaveBeenCalled();
    });
    expect(result.current.isGroupsLoaded).toBe(true);
    expect(result.current.groupsData).toEqual([
      {
        lineKey: 'lineKey1',
        sportId: 1,
        sportName: 'Sport 1',
        categoryId: undefined,
        categoryName: undefined,
        tournamentIds: undefined
      }
    ]);
  });

  it('handles errors', () => {
    (useSportsbookStore.getState as jest.Mock).mockReturnValue({});
    (useFetchEventsFilter as jest.Mock).mockReturnValue('mockFilterValue');

    (getEventsRequestParams as jest.Mock).mockImplementation(() => {
      throw new Error('Mock error');
    });

    const { result, rerender } = renderHook(() =>
      useCustomFilterGroups({ filter: { mockFilter: 'mockFilter' } })
    );

    rerender();

    expect(result.current.isGroupsLoaded).toBe(false);
    expect(result.current.groupsData).toEqual([]);
  });
});
