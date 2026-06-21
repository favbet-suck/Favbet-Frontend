import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useUserStore } from '@namespace/user/src/store';
import { bonusesActions } from '../../store';
import { useFundsBonusesHistoryFetchCallbacks } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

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

jest.mock('@namespace/user', () => ({}));

jest.mock('../../store', () => ({
  bonusesActions: {
    FETCH_FUNDS_BONUSES_HISTORY_DATA: jest.fn(),
    FETCH_MORE_FUNDS_BONUSES_HISTORY: jest.fn()
  }
}));

jest.mock('react', () => {
  const originalReact = jest.requireActual('react');
  return {
    ...originalReact,
    useContext: jest.fn()
  };
});

describe('useFundsBonusesHistoryFetchCallbacks', () => {
  const mockErrorNotification = jest.fn();
  const mockT = jest.fn((key) => key);
  const mockUser = {
    activeWallet: {
      currency: 'USD'
    }
  };

  beforeEach(() => {
    (useI18n as jest.Mock).mockReturnValue({
      t: mockT
    });

    (useNotifications as jest.Mock).mockReturnValue({
      errorNotification: mockErrorNotification
    });

    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: true
    });

    (useOtherSettings as jest.Mock).mockReturnValue({
      isPreWagerBonusesEnabled: false
    });

    useUserStore.setState(mockUser);

    (
      bonusesActions.FETCH_FUNDS_BONUSES_HISTORY_DATA as jest.Mock
    ).mockResolvedValue(undefined);
    (
      bonusesActions.FETCH_MORE_FUNDS_BONUSES_HISTORY as jest.Mock
    ).mockResolvedValue(undefined);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() => useFundsBonusesHistoryFetchCallbacks());

    expect(result.current.isInitialLoaded).toBe(false);
    expect(result.current.isFetchingBonuses).toBe(true);
    expect(result.current.isFetchingMoreBonuses).toBe(false);
    expect(typeof result.current.loadBonusesHistoryList).toBe('function');
    expect(typeof result.current.loadMoreBonusesHistoryList).toBe('function');
  });

  it('should call FETCH_FUNDS_BONUSES_HISTORY_DATA when loadBonusesHistoryList is called', async () => {
    const { result } = renderHook(() => useFundsBonusesHistoryFetchCallbacks());

    expect(result.current.isInitialLoaded).toBe(false);
    expect(result.current.isFetchingBonuses).toBe(true);

    await act(async () => await result.current.loadBonusesHistoryList());

    expect(
      bonusesActions.FETCH_FUNDS_BONUSES_HISTORY_DATA
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'desktop',
      isPreWagerBonusesEnabled: false,
      currency: 'USD',
      filterBonusesByCurrency: undefined
    });

    expect(result.current.isInitialLoaded).toBe(true);
    expect(result.current.isFetchingBonuses).toBe(false);
  });

  it('should call FETCH_FUNDS_BONUSES_HISTORY_DATA with filterBonusesByCurrency when provided', async () => {
    const { result } = renderHook(() =>
      useFundsBonusesHistoryFetchCallbacks({ filterBonusesByCurrency: true })
    );

    await act(async () => await result.current.loadBonusesHistoryList());

    expect(
      bonusesActions.FETCH_FUNDS_BONUSES_HISTORY_DATA
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'desktop',
      isPreWagerBonusesEnabled: false,
      currency: 'USD',
      filterBonusesByCurrency: true
    });
  });

  it('should call FETCH_MORE_FUNDS_BONUSES_HISTORY when loadMoreBonusesHistoryList is called', async () => {
    const { result } = renderHook(() => useFundsBonusesHistoryFetchCallbacks());

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => await result.current.loadMoreBonusesHistoryList());

    expect(
      bonusesActions.FETCH_MORE_FUNDS_BONUSES_HISTORY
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
      bonusesActions.FETCH_FUNDS_BONUSES_HISTORY_DATA as jest.Mock
    ).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() => useFundsBonusesHistoryFetchCallbacks());

    await act(async () => await result.current.loadBonusesHistoryList());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isInitialLoaded).toBe(true);
    expect(result.current.isFetchingBonuses).toBe(false);
  });

  it('should handle errors in loadMoreBonusesHistoryList', async () => {
    (
      bonusesActions.FETCH_MORE_FUNDS_BONUSES_HISTORY as jest.Mock
    ).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() => useFundsBonusesHistoryFetchCallbacks());

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => await result.current.loadMoreBonusesHistoryList());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should call FETCH_MORE_FUNDS_BONUSES_HISTORY with incremented page', async () => {
    const { result } = renderHook(() => useFundsBonusesHistoryFetchCallbacks());

    // First call to loadMoreBonusesHistoryList
    await act(async () => await result.current.loadMoreBonusesHistoryList());

    // Check first API call with page 2
    expect(
      bonusesActions.FETCH_MORE_FUNDS_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Initial page (1) + 1
      },
      platform: 'desktop'
    });

    // Reset mock to check second call
    (bonusesActions.FETCH_MORE_FUNDS_BONUSES_HISTORY as jest.Mock).mockClear();

    // Second call to loadMoreBonusesHistoryList
    await act(async () => await result.current.loadMoreBonusesHistoryList());

    // Check second API call with page 3
    expect(
      bonusesActions.FETCH_MORE_FUNDS_BONUSES_HISTORY
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 3 // Now page should be 2 + 1 = 3
      },
      platform: 'desktop'
    });
  });

  it('should use mobile platform when on mobile device', async () => {
    // Mock device as mobile
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: false
    });

    const { result } = renderHook(() => useFundsBonusesHistoryFetchCallbacks());

    await act(async () => await result.current.loadBonusesHistoryList());

    expect(
      bonusesActions.FETCH_FUNDS_BONUSES_HISTORY_DATA
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'mobile',
      isPreWagerBonusesEnabled: false,
      currency: 'USD',
      filterBonusesByCurrency: undefined
    });
  });

  it('should use isPreWagerBonusesEnabled from settings', async () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      isPreWagerBonusesEnabled: true
    });

    const { result } = renderHook(() => useFundsBonusesHistoryFetchCallbacks());

    await act(async () => await result.current.loadBonusesHistoryList());

    expect(
      bonusesActions.FETCH_FUNDS_BONUSES_HISTORY_DATA
    ).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'desktop',
      isPreWagerBonusesEnabled: true,
      currency: 'USD',
      filterBonusesByCurrency: undefined
    });
  });
});
