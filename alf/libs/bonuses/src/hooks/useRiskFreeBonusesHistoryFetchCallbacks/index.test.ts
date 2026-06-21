import { act, renderHook } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { bonusesActions } from '../../store';
import { useRiskFreeBonusesHistoryFetchCallbacks } from './index';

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
    FETCH_RISK_FREE_BONUSES_HISTORY_DATA: jest.fn(),
    FETCH_MORE_RISK_FREE_BONUSES_HISTORY: jest.fn()
  }
}));

describe('useRiskFreeBonusesHistoryFetchCallbacks', () => {
  const mockErrorNotification = jest.fn();
  const mockT = jest.fn((key) => key);

  beforeEach(() => {
    jest.clearAllMocks();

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
      bonusesActions.FETCH_RISK_FREE_BONUSES_HISTORY_DATA as jest.Mock
    ).mockResolvedValue(undefined);
    (
      bonusesActions.FETCH_MORE_RISK_FREE_BONUSES_HISTORY as jest.Mock
    ).mockResolvedValue(undefined);
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() =>
      useRiskFreeBonusesHistoryFetchCallbacks()
    );

    expect(result.current.isFetchingBonuses).toBe(true);
    expect(result.current.isFetchingMoreBonuses).toBe(false);
    expect(typeof result.current.loadBonusesList).toBe('function');
    expect(typeof result.current.loadMoreBonusesList).toBe('function');
  });

  it('should call FETCH_RISK_FREE_BONUSES_HISTORY_DATA when loadBonusesList is called', async () => {
    const { result } = renderHook(() =>
      useRiskFreeBonusesHistoryFetchCallbacks()
    );

    expect(result.current.isFetchingBonuses).toBe(true);

    await act(async () => await result.current.loadBonusesList());

    expect(
      bonusesActions.FETCH_RISK_FREE_BONUSES_HISTORY_DATA
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'desktop'
    });

    expect(result.current.isFetchingBonuses).toBe(false);
  });

  it('should call FETCH_MORE_RISK_FREE_BONUSES_HISTORY when loadMoreBonusesList is called', async () => {
    const { result } = renderHook(() =>
      useRiskFreeBonusesHistoryFetchCallbacks()
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => await result.current.loadMoreBonusesList());

    expect(
      bonusesActions.FETCH_MORE_RISK_FREE_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Initial page (1) + 1
      },
      platform: 'desktop'
    });

    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should handle errors in loadBonusesList', async () => {
    (
      bonusesActions.FETCH_RISK_FREE_BONUSES_HISTORY_DATA as jest.Mock
    ).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() =>
      useRiskFreeBonusesHistoryFetchCallbacks()
    );

    await act(async () => await result.current.loadBonusesList());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isFetchingBonuses).toBe(false);
  });

  it('should handle errors in loadMoreBonusesList', async () => {
    (
      bonusesActions.FETCH_MORE_RISK_FREE_BONUSES_HISTORY as jest.Mock
    ).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() =>
      useRiskFreeBonusesHistoryFetchCallbacks()
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => await result.current.loadMoreBonusesList());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should call FETCH_MORE_RISK_FREE_BONUSES_HISTORY with incremented page', async () => {
    const { result } = renderHook(() =>
      useRiskFreeBonusesHistoryFetchCallbacks()
    );

    // First call to loadMoreBonusesList
    await act(async () => await result.current.loadMoreBonusesList());

    // Check first API call with page 2
    expect(
      bonusesActions.FETCH_MORE_RISK_FREE_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Initial page (1) + 1
      },
      platform: 'desktop'
    });

    // Reset mock to check second call
    (
      bonusesActions.FETCH_MORE_RISK_FREE_BONUSES_HISTORY as jest.Mock
    ).mockClear();

    // Second call to loadMoreBonusesList
    await act(async () => await result.current.loadMoreBonusesList());

    // Check second API call with page 3
    expect(
      bonusesActions.FETCH_MORE_RISK_FREE_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 3 // Page should be incremented to 3
      },
      platform: 'desktop'
    });
  });

  it('should use mobile platform when on mobile device', async () => {
    // Mock mobile device
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: true,
      isTablet: false
    });

    const { result } = renderHook(() =>
      useRiskFreeBonusesHistoryFetchCallbacks()
    );

    await act(async () => await result.current.loadBonusesList());

    expect(
      bonusesActions.FETCH_RISK_FREE_BONUSES_HISTORY_DATA
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'mobile'
    });
  });

  it('should use mobile platform when on tablet device', async () => {
    // Mock tablet device
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: false,
      isTablet: true
    });

    const { result } = renderHook(() =>
      useRiskFreeBonusesHistoryFetchCallbacks()
    );

    await act(async () => await result.current.loadBonusesList());

    expect(
      bonusesActions.FETCH_RISK_FREE_BONUSES_HISTORY_DATA
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'mobile'
    });
  });
  it('should maintain page state between multiple calls', async () => {
    const { result } = renderHook(() =>
      useRiskFreeBonusesHistoryFetchCallbacks()
    );

    // First call to loadMoreBonusesList
    await act(async () => await result.current.loadMoreBonusesList());
    expect(
      bonusesActions.FETCH_MORE_RISK_FREE_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 2
      },
      platform: 'desktop'
    });

    // Second call to loadMoreBonusesList
    (
      bonusesActions.FETCH_MORE_RISK_FREE_BONUSES_HISTORY as jest.Mock
    ).mockClear();
    await act(async () => await result.current.loadMoreBonusesList());
    expect(
      bonusesActions.FETCH_MORE_RISK_FREE_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 3
      },
      platform: 'desktop'
    });

    // Call loadBonusesList which uses fixed page 1
    (
      bonusesActions.FETCH_RISK_FREE_BONUSES_HISTORY_DATA as jest.Mock
    ).mockClear();
    await act(async () => await result.current.loadBonusesList());
    expect(
      bonusesActions.FETCH_RISK_FREE_BONUSES_HISTORY_DATA
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'desktop'
    });

    // Call loadMoreBonusesList again, should use page 4 now
    (
      bonusesActions.FETCH_MORE_RISK_FREE_BONUSES_HISTORY as jest.Mock
    ).mockClear();
    await act(async () => await result.current.loadMoreBonusesList());
    expect(
      bonusesActions.FETCH_MORE_RISK_FREE_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 4
      },
      platform: 'desktop'
    });
  });
});
