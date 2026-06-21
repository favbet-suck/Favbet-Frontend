import { act, renderHook } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useUserStore } from '@namespace/user/src/store';
import { bonusesActions } from '../../store';
import { useBffBonusesHistoryFetchCallbacks } from './index';

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('../../store', () => ({
  bonusesActions: {
    FETCH_ALL_TYPES_BONUSES_HISTORY: jest.fn(),
    FETCH_MORE_ALL_TYPES_BONUSES_HISTORY: jest.fn(),
    RESET_BONUSES_LIST: jest.fn()
  }
}));

describe('useBffBonusesHistoryFetchCallbacks', () => {
  const mockErrorNotification = jest.fn();
  const mockT = jest.fn((key) => key);
  const mockUser = {
    activeWallet: {
      currency: 'USD'
    }
  };

  beforeEach(() => {
    useUserStore.setState(mockUser);

    (useI18n as jest.Mock).mockReturnValue({
      t: mockT
    });

    (useNotifications as jest.Mock).mockReturnValue({
      errorNotification: mockErrorNotification
    });

    (
      bonusesActions.FETCH_ALL_TYPES_BONUSES_HISTORY as jest.Mock
    ).mockResolvedValue(undefined);
    (
      bonusesActions.FETCH_MORE_ALL_TYPES_BONUSES_HISTORY as jest.Mock
    ).mockResolvedValue(undefined);
    (bonusesActions.RESET_BONUSES_LIST as jest.Mock).mockReturnValue(undefined);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() =>
      useBffBonusesHistoryFetchCallbacks({
        bonusSection: 'all'
      })
    );

    expect(result.current.isInitialLoaded).toBe(false);
    expect(result.current.isFetchingBonuses).toBe(true);
    expect(result.current.isFetchingMoreBonuses).toBe(false);
    expect(result.current.isShowRefreshPage).toBe(false);
    expect(typeof result.current.loadBonusesHistoryList).toBe('function');
    expect(typeof result.current.loadMoreBonusesHistoryList).toBe('function');
  });

  it('should call FETCH_ALL_TYPES_BONUSES_HISTORY when loadBonusesHistoryList is called', async () => {
    const { result } = renderHook(() =>
      useBffBonusesHistoryFetchCallbacks({
        bonusSection: 'all'
      })
    );

    expect(result.current.isInitialLoaded).toBe(false);
    expect(result.current.isFetchingBonuses).toBe(true);

    await act(async () => {
      await result.current.loadBonusesHistoryList();
    });

    expect(bonusesActions.FETCH_ALL_TYPES_BONUSES_HISTORY).toHaveBeenCalledWith(
      {
        currency: 'USD',
        bonusSection: 'all'
      }
    );

    expect(result.current.isInitialLoaded).toBe(true);
    expect(result.current.isFetchingBonuses).toBe(false);
  });

  it('should call FETCH_MORE_ALL_TYPES_BONUSES_HISTORY when loadMoreBonusesHistoryList is called', async () => {
    const { result } = renderHook(() =>
      useBffBonusesHistoryFetchCallbacks({
        bonusSection: 'all'
      })
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => {
      await result.current.loadMoreBonusesHistoryList();
    });

    expect(
      bonusesActions.FETCH_MORE_ALL_TYPES_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      page: 2, // Initial page (1) + 1
      currency: 'USD',
      bonusSection: 'all'
    });

    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should handle errors in loadBonusesHistoryList', async () => {
    (
      bonusesActions.FETCH_ALL_TYPES_BONUSES_HISTORY as jest.Mock
    ).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() =>
      useBffBonusesHistoryFetchCallbacks({
        bonusSection: 'all'
      })
    );

    await act(async () => {
      await result.current.loadBonusesHistoryList();
    });

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isInitialLoaded).toBe(true);
    expect(result.current.isFetchingBonuses).toBe(false);
    expect(result.current.isShowRefreshPage).toBe(false);
  });

  it('should set isShowRefreshPage to true when bff_error_7 occurs', async () => {
    const bffError = { errorCode: 'bff_error_7' };
    (
      bonusesActions.FETCH_ALL_TYPES_BONUSES_HISTORY as jest.Mock
    ).mockRejectedValue(bffError);

    const { result } = renderHook(() =>
      useBffBonusesHistoryFetchCallbacks({
        bonusSection: 'all'
      })
    );

    await act(async () => {
      await result.current.loadBonusesHistoryList();
    });

    expect(mockErrorNotification).not.toHaveBeenCalled();
    expect(bonusesActions.RESET_BONUSES_LIST).toHaveBeenCalledWith({
      isHistory: true,
      bonusSection: 'all'
    });
    expect(result.current.isShowRefreshPage).toBe(true);
    expect(result.current.isInitialLoaded).toBe(true);
    expect(result.current.isFetchingBonuses).toBe(false);
  });

  it('should handle errors in loadMoreBonusesHistoryList', async () => {
    (
      bonusesActions.FETCH_MORE_ALL_TYPES_BONUSES_HISTORY as jest.Mock
    ).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() =>
      useBffBonusesHistoryFetchCallbacks({
        bonusSection: 'all'
      })
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => {
      await result.current.loadMoreBonusesHistoryList();
    });

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should set isShowRefreshPage to true when bff_error_7 occurs in loadMoreBonusesHistoryList', async () => {
    const bffError = { errorCode: 'bff_error_7' };
    (
      bonusesActions.FETCH_MORE_ALL_TYPES_BONUSES_HISTORY as jest.Mock
    ).mockRejectedValue(bffError);

    const { result } = renderHook(() =>
      useBffBonusesHistoryFetchCallbacks({
        bonusSection: 'all'
      })
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);
    expect(result.current.isShowRefreshPage).toBe(false);

    await act(async () => {
      await result.current.loadMoreBonusesHistoryList();
    });

    expect(mockErrorNotification).not.toHaveBeenCalled();
    expect(bonusesActions.RESET_BONUSES_LIST).toHaveBeenCalledWith({
      isHistory: true,
      bonusSection: 'all'
    });
    expect(result.current.isShowRefreshPage).toBe(true);
    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should call FETCH_MORE_ALL_TYPES_BONUSES_HISTORY with incremented page', async () => {
    const { result } = renderHook(() =>
      useBffBonusesHistoryFetchCallbacks({
        bonusSection: 'all'
      })
    );

    // First call to loadMoreBonusesHistoryList
    await act(async () => {
      await result.current.loadMoreBonusesHistoryList();
    });

    // Check first API call with page 2
    expect(
      bonusesActions.FETCH_MORE_ALL_TYPES_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      page: 2, // Initial page (1) + 1
      currency: 'USD',
      bonusSection: 'all'
    });

    // Reset mock to check second call
    (
      bonusesActions.FETCH_MORE_ALL_TYPES_BONUSES_HISTORY as jest.Mock
    ).mockClear();

    // Second call to loadMoreBonusesList
    await act(async () => {
      await result.current.loadMoreBonusesHistoryList();
    });

    // Check second API call with page 3
    expect(
      bonusesActions.FETCH_MORE_ALL_TYPES_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      page: 3, // Now page should be 2 + 1 = 3
      currency: 'USD',
      bonusSection: 'all'
    });
  });

  it('should pass filters to API calls when filters are provided', async () => {
    const filters = {
      bonusTypes: ['funds', 'freeSpins'],
      bonusStatuses: ['active', 'expired']
    };

    const { result } = renderHook(() =>
      useBffBonusesHistoryFetchCallbacks({
        bonusSection: 'all',
        filters
      })
    );

    await act(async () => {
      await result.current.loadBonusesHistoryList();
    });

    expect(bonusesActions.FETCH_ALL_TYPES_BONUSES_HISTORY).toHaveBeenCalledWith(
      {
        currency: 'USD',
        bonusSection: 'all',
        filterData: filters
      }
    );

    await act(async () => {
      await result.current.loadMoreBonusesHistoryList();
    });

    expect(
      bonusesActions.FETCH_MORE_ALL_TYPES_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      page: 2,
      currency: 'USD',
      bonusSection: 'all',
      filterData: filters
    });
  });

  it('should not pass filterData when filters are null', async () => {
    const { result } = renderHook(() =>
      useBffBonusesHistoryFetchCallbacks({
        bonusSection: 'all',
        filters: null
      })
    );

    await act(async () => {
      await result.current.loadBonusesHistoryList();
    });

    expect(bonusesActions.FETCH_ALL_TYPES_BONUSES_HISTORY).toHaveBeenCalledWith(
      {
        currency: 'USD',
        bonusSection: 'all'
      }
    );

    await act(async () => {
      await result.current.loadMoreBonusesHistoryList();
    });

    expect(
      bonusesActions.FETCH_MORE_ALL_TYPES_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      page: 2,
      currency: 'USD',
      bonusSection: 'all'
    });
  });
});
