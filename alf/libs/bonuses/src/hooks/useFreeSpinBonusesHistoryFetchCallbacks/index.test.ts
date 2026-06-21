import { act, renderHook } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { bonusesActions } from '../../store';
import { useFreeSpinBonusesHistoryFetchCallbacks } from './index';

jest.mock('@namespace/device', () => ({
  FORM_FACTORS_MAP: {
    MOBILE: 'mobile',
    DESKTOP: 'desktop'
  },
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('../../store', () => ({
  bonusesActions: {
    FETCH_FREE_SPINS_BONUSES_HISTORY_DATA: jest.fn(),
    FETCH_MORE_FREE_SPINS_BONUSES_HISTORY: jest.fn()
  }
}));

describe('useFreeSpinBonusesHistoryFetchCallbacks', () => {
  const mockErrorNotification = jest.fn();
  const mockT = jest.fn((key) => key);

  beforeEach(() => {
    (useI18n as jest.Mock).mockReturnValue({
      t: mockT
    });

    (useNotifications as jest.Mock).mockReturnValue({
      errorNotification: mockErrorNotification
    });

    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: false,
      isTablet: false
    });

    (
      bonusesActions.FETCH_FREE_SPINS_BONUSES_HISTORY_DATA as jest.Mock
    ).mockResolvedValue(undefined);
    (
      bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES_HISTORY as jest.Mock
    ).mockResolvedValue(undefined);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() =>
      useFreeSpinBonusesHistoryFetchCallbacks()
    );

    expect(result.current.isInitialLoaded).toBe(false);
    expect(result.current.isFetchingBonuses).toBe(true);
    expect(result.current.isFetchingMoreBonuses).toBe(false);
    expect(typeof result.current.loadBonusesHistoryList).toBe('function');
    expect(typeof result.current.loadMoreBonusesHistoryList).toBe('function');
  });

  it('should call FETCH_FREE_SPINS_BONUSES_HISTORY_DATA when loadBonusesHistoryList is called', async () => {
    const { result } = renderHook(() =>
      useFreeSpinBonusesHistoryFetchCallbacks()
    );

    expect(result.current.isInitialLoaded).toBe(false);
    expect(result.current.isFetchingBonuses).toBe(true);

    await act(async () => await result.current.loadBonusesHistoryList());

    expect(
      bonusesActions.FETCH_FREE_SPINS_BONUSES_HISTORY_DATA
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'desktop'
    });

    expect(result.current.isInitialLoaded).toBe(true);
    expect(result.current.isFetchingBonuses).toBe(false);
  });

  it('should call FETCH_MORE_FREE_SPINS_BONUSES_HISTORY when loadMoreBonusesHistoryList is called', async () => {
    const { result } = renderHook(() =>
      useFreeSpinBonusesHistoryFetchCallbacks()
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => await result.current.loadMoreBonusesHistoryList());

    expect(
      bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Initial page (1) + 1
      },
      platform: 'desktop'
    });

    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should handle errors in loadBonusesHistoryList', async () => {
    (
      bonusesActions.FETCH_FREE_SPINS_BONUSES_HISTORY_DATA as jest.Mock
    ).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() =>
      useFreeSpinBonusesHistoryFetchCallbacks()
    );

    await act(async () => await result.current.loadBonusesHistoryList());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isInitialLoaded).toBe(true);
    expect(result.current.isFetchingBonuses).toBe(false);
  });

  it('should handle errors in loadMoreBonusesHistoryList', async () => {
    (
      bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES_HISTORY as jest.Mock
    ).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() =>
      useFreeSpinBonusesHistoryFetchCallbacks()
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => await result.current.loadMoreBonusesHistoryList());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should call FETCH_MORE_FREE_SPINS_BONUSES_HISTORY with incremented page', async () => {
    const { result } = renderHook(() =>
      useFreeSpinBonusesHistoryFetchCallbacks()
    );

    // First call to loadMoreBonusesHistoryList
    await act(async () => await result.current.loadMoreBonusesHistoryList());

    // Check first API call with page 2
    expect(
      bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Initial page (1) + 1
      },
      platform: 'desktop'
    });

    // Reset mock to check second call
    (
      bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES_HISTORY as jest.Mock
    ).mockClear();

    // Second call to loadMoreBonusesHistoryList
    await act(async () => await result.current.loadMoreBonusesHistoryList());

    // Check second API call with page 3
    expect(
      bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 3 // Now page should be 2 + 1 = 3
      },
      platform: 'desktop'
    });
  });

  it('should use mobile platform when on mobile or tablet device', async () => {
    // Mock device as mobile
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: true,
      isTablet: false
    });

    const { result } = renderHook(() =>
      useFreeSpinBonusesHistoryFetchCallbacks()
    );

    await act(async () => await result.current.loadBonusesHistoryList());

    expect(
      bonusesActions.FETCH_FREE_SPINS_BONUSES_HISTORY_DATA
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'mobile'
    });

    // Reset mock
    (
      bonusesActions.FETCH_FREE_SPINS_BONUSES_HISTORY_DATA as jest.Mock
    ).mockClear();

    // Mock device as tablet
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: false,
      isTablet: true
    });

    // Re-render with new mock
    const { result: tabletResult } = renderHook(() =>
      useFreeSpinBonusesHistoryFetchCallbacks()
    );

    await act(async () => {
      await tabletResult.current.loadBonusesHistoryList();
    });

    expect(
      bonusesActions.FETCH_FREE_SPINS_BONUSES_HISTORY_DATA
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'mobile'
    });
  });

  it('should reset page to 1 when loadBonusesHistoryList is called', async () => {
    const { result } = renderHook(() =>
      useFreeSpinBonusesHistoryFetchCallbacks()
    );

    // First load more to increment page
    await act(async () => await result.current.loadMoreBonusesHistoryList());

    // Reset mocks
    (
      bonusesActions.FETCH_FREE_SPINS_BONUSES_HISTORY_DATA as jest.Mock
    ).mockClear();
    (
      bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES_HISTORY as jest.Mock
    ).mockClear();

    // Now call loadBonusesHistoryList which should reset page to 1
    await act(async () => await result.current.loadBonusesHistoryList());

    // Then call loadMoreBonusesHistoryList again, page should be 2 (not 3)
    await act(async () => await result.current.loadMoreBonusesHistoryList());

    expect(
      bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Should be reset to 1 + 1 = 2
      },
      platform: 'desktop'
    });
  });
});
