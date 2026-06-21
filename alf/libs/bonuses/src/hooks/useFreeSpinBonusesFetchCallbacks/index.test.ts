import { act, renderHook } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { bonusesActions } from '../../store';
import { useFreeSpinBonusesFetchCallbacks } from './index';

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
    FETCH_FREE_SPINS_BONUSES_DATA: jest.fn(),
    FETCH_MORE_FREE_SPINS_BONUSES: jest.fn()
  }
}));

describe('useFreeSpinBonusesFetchCallbacks', () => {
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
      bonusesActions.FETCH_FREE_SPINS_BONUSES_DATA as jest.Mock
    ).mockResolvedValue(undefined);
    (
      bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES as jest.Mock
    ).mockResolvedValue(undefined);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() => useFreeSpinBonusesFetchCallbacks());

    expect(result.current.isInitialLoaded).toBe(false);
    expect(result.current.isFetchingBonuses).toBe(true);
    expect(result.current.isFetchingMoreBonuses).toBe(false);
    expect(typeof result.current.loadBonusesList).toBe('function');
    expect(typeof result.current.loadMoreBonusesList).toBe('function');
  });

  it('should call FETCH_FREE_SPINS_BONUSES_DATA when loadBonusesList is called', async () => {
    const { result } = renderHook(() => useFreeSpinBonusesFetchCallbacks());

    expect(result.current.isInitialLoaded).toBe(false);
    expect(result.current.isFetchingBonuses).toBe(true);

    await act(async () => await result.current.loadBonusesList());

    expect(bonusesActions.FETCH_FREE_SPINS_BONUSES_DATA).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'desktop'
    });

    expect(result.current.isInitialLoaded).toBe(true);
    expect(result.current.isFetchingBonuses).toBe(false);
  });

  it('should call FETCH_MORE_FREE_SPINS_BONUSES when loadMoreBonusesList is called', async () => {
    const { result } = renderHook(() => useFreeSpinBonusesFetchCallbacks());

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => await result.current.loadMoreBonusesList());

    expect(bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Initial page (1) + 1
      },
      platform: 'desktop'
    });

    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should handle errors in loadBonusesList', async () => {
    (
      bonusesActions.FETCH_FREE_SPINS_BONUSES_DATA as jest.Mock
    ).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() => useFreeSpinBonusesFetchCallbacks());

    await act(async () => await result.current.loadBonusesList());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isInitialLoaded).toBe(true);
    expect(result.current.isFetchingBonuses).toBe(false);
  });

  it('should handle errors in loadMoreBonusesList', async () => {
    (
      bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES as jest.Mock
    ).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() => useFreeSpinBonusesFetchCallbacks());

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => await result.current.loadMoreBonusesList());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should call FETCH_MORE_FREE_SPINS_BONUSES with incremented page', async () => {
    const { result } = renderHook(() => useFreeSpinBonusesFetchCallbacks());

    // First call to loadMoreBonusesList
    await act(async () => await result.current.loadMoreBonusesList());

    // Check first API call with page 2
    expect(bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Initial page (1) + 1
      },
      platform: 'desktop'
    });

    // Reset mock to check second call
    (bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES as jest.Mock).mockClear();

    // Second call to loadMoreBonusesList
    await act(async () => await result.current.loadMoreBonusesList());

    // Check second API call with page 3
    expect(bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES).toHaveBeenCalledWith({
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

    const { result } = renderHook(() => useFreeSpinBonusesFetchCallbacks());

    await act(async () => await result.current.loadBonusesList());

    expect(bonusesActions.FETCH_FREE_SPINS_BONUSES_DATA).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'mobile'
    });

    // Reset mock
    (bonusesActions.FETCH_FREE_SPINS_BONUSES_DATA as jest.Mock).mockClear();

    // Mock device as tablet
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: false,
      isTablet: true
    });

    // Re-render with new mock
    const { result: tabletResult } = renderHook(() =>
      useFreeSpinBonusesFetchCallbacks()
    );

    await act(async () => {
      await tabletResult.current.loadBonusesList();
    });

    expect(bonusesActions.FETCH_FREE_SPINS_BONUSES_DATA).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'mobile'
    });
  });

  it('should reset page to 1 when loadBonusesList is called', async () => {
    const { result } = renderHook(() => useFreeSpinBonusesFetchCallbacks());

    // First load more to increment page
    await act(async () => await result.current.loadMoreBonusesList());

    // Reset mock
    (bonusesActions.FETCH_FREE_SPINS_BONUSES_DATA as jest.Mock).mockClear();
    (bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES as jest.Mock).mockClear();

    // Now call loadBonusesList which should reset page to 1
    await act(async () => await result.current.loadBonusesList());

    // Then call loadMoreBonusesList again, page should be 2 (not 3)
    await act(async () => await result.current.loadMoreBonusesList());

    expect(bonusesActions.FETCH_MORE_FREE_SPINS_BONUSES).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Should be reset to 1 + 1 = 2
      },
      platform: 'desktop'
    });
  });
});
