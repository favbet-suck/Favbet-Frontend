import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useUserStore } from '@namespace/user/src/store';
import { bonusesActions } from '../../store';
import { useFundsBonusesFetchCallbacks } from './index';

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

jest.mock('../../store', () => ({
  bonusesActions: {
    FETCH_FUNDS_BONUSES_DATA: jest.fn(),
    FETCH_MORE_FUNDS_BONUSES: jest.fn()
  }
}));

describe('useFundsBonusesFetchCallbacks', () => {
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

    (bonusesActions.FETCH_FUNDS_BONUSES_DATA as jest.Mock).mockResolvedValue(
      undefined
    );
    (bonusesActions.FETCH_MORE_FUNDS_BONUSES as jest.Mock).mockResolvedValue(
      undefined
    );
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() => useFundsBonusesFetchCallbacks({}));

    expect(result.current.isInitialLoaded).toBe(false);
    expect(result.current.isFetchingBonuses).toBe(true);
    expect(result.current.isFetchingMoreBonuses).toBe(false);
    expect(typeof result.current.loadBonusesList).toBe('function');
    expect(typeof result.current.loadMoreBonusesList).toBe('function');
  });

  it('should call FETCH_FUNDS_BONUSES_DATA when loadBonusesList is called', async () => {
    const { result } = renderHook(() => useFundsBonusesFetchCallbacks({}));

    expect(result.current.isInitialLoaded).toBe(false);
    expect(result.current.isFetchingBonuses).toBe(true);

    await act(async () => await result.current.loadBonusesList());

    expect(bonusesActions.FETCH_FUNDS_BONUSES_DATA).toHaveBeenCalledWith({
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

  it('should call FETCH_FUNDS_BONUSES_DATA with filterBonusesByCurrency when provided', async () => {
    const { result } = renderHook(() =>
      useFundsBonusesFetchCallbacks({
        filterBonusesByCurrency: true
      })
    );

    await act(async () => await result.current.loadBonusesList());

    expect(bonusesActions.FETCH_FUNDS_BONUSES_DATA).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'desktop',
      isPreWagerBonusesEnabled: false,
      currency: 'USD',
      filterBonusesByCurrency: true
    });
  });

  it('should call FETCH_MORE_FUNDS_BONUSES when loadMoreBonusesList is called', async () => {
    const { result } = renderHook(() => useFundsBonusesFetchCallbacks({}));

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => await result.current.loadMoreBonusesList());

    expect(bonusesActions.FETCH_MORE_FUNDS_BONUSES).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Initial page (1) + 1
      },
      platform: 'desktop'
    });

    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should handle errors in loadBonusesList', async () => {
    (bonusesActions.FETCH_FUNDS_BONUSES_DATA as jest.Mock).mockRejectedValue(
      new Error('API error')
    );

    const { result } = renderHook(() => useFundsBonusesFetchCallbacks({}));

    await act(async () => await result.current.loadBonusesList());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isInitialLoaded).toBe(true);
    expect(result.current.isFetchingBonuses).toBe(false);
  });

  it('should handle errors in loadMoreBonusesList', async () => {
    (bonusesActions.FETCH_MORE_FUNDS_BONUSES as jest.Mock).mockRejectedValue(
      new Error('API error')
    );

    const { result } = renderHook(() => useFundsBonusesFetchCallbacks({}));

    expect(result.current.isFetchingMoreBonuses).toBe(false);

    await act(async () => await result.current.loadMoreBonusesList());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isFetchingMoreBonuses).toBe(false);
  });

  it('should call FETCH_MORE_FUNDS_BONUSES with incremented page', async () => {
    const { result } = renderHook(() => useFundsBonusesFetchCallbacks({}));

    // First call to loadMoreBonusesList
    await act(async () => await result.current.loadMoreBonusesList());

    // Check first API call with page 2
    expect(bonusesActions.FETCH_MORE_FUNDS_BONUSES).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Initial page (1) + 1
      },
      platform: 'desktop'
    });

    // Reset mock to check second call
    (bonusesActions.FETCH_MORE_FUNDS_BONUSES as jest.Mock).mockClear();

    // Second call to loadMoreBonusesList
    await act(async () => await result.current.loadMoreBonusesList());

    // Check second API call with page 3
    expect(bonusesActions.FETCH_MORE_FUNDS_BONUSES).toHaveBeenCalledWith({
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

    const { result } = renderHook(() => useFundsBonusesFetchCallbacks({}));

    await act(async () => await result.current.loadBonusesList());

    expect(bonusesActions.FETCH_FUNDS_BONUSES_DATA).toHaveBeenCalledWith({
      filter: {
        currentPage: 1
      },
      platform: 'mobile',
      isPreWagerBonusesEnabled: false,
      currency: 'USD',
      filterBonusesByCurrency: undefined
    });
  });

  it('should reset page to 1 when loadBonusesList is called', async () => {
    const { result } = renderHook(() => useFundsBonusesFetchCallbacks({}));

    // First load more to increment page
    await act(async () => await result.current.loadMoreBonusesList());

    // Reset mock
    (bonusesActions.FETCH_FUNDS_BONUSES_DATA as jest.Mock).mockClear();
    (bonusesActions.FETCH_MORE_FUNDS_BONUSES as jest.Mock).mockClear();

    // Now call loadBonusesList which should reset page to 1
    await act(async () => await result.current.loadBonusesList());

    // Then call loadMoreBonusesList again, page should be 2 (not 3)
    await act(async () => await result.current.loadMoreBonusesList());

    expect(bonusesActions.FETCH_MORE_FUNDS_BONUSES).toHaveBeenCalledWith({
      filter: {
        currentPage: 2 // Should be reset to 1 + 1 = 2
      },
      platform: 'desktop'
    });
  });

  it('should use isPreWagerBonusesEnabled from settings', async () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      isPreWagerBonusesEnabled: true
    });

    const { result } = renderHook(() => useFundsBonusesFetchCallbacks({}));

    await act(async () => await result.current.loadBonusesList());

    expect(bonusesActions.FETCH_FUNDS_BONUSES_DATA).toHaveBeenCalledWith({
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
