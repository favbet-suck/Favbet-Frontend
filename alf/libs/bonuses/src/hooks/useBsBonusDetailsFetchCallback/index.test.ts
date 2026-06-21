import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useUserStore } from '@namespace/user/src/store';
import { bonusesActions } from '../../store';
import { useBsBonusDetailsFetchCallback } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useGetCurrencySymbol: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('../../store', () => ({
  bonusesActions: {
    FETCH_BS_BONUS_DETAILS: jest.fn()
  }
}));

describe('useBsBonusDetailsFetchCallback', () => {
  const mockErrorNotification = jest.fn();
  const mockT = jest.fn((key) => key);
  const mockGetCurrencySymbol = jest.fn((currency) => `${currency}_SYMBOL`);
  const mockUser = {
    activeWallet: {
      currency: 'USD'
    }
  };
  const bonusId = 'bonus-123';

  beforeEach(() => {
    useUserStore.setState(mockUser);

    (useI18n as jest.Mock).mockReturnValue({
      t: mockT
    });

    (useNotifications as jest.Mock).mockReturnValue({
      errorNotification: mockErrorNotification
    });

    (useOtherSettings as jest.Mock).mockReturnValue({
      isDisplayCurrencySymbol: false
    });

    (useGetCurrencySymbol as jest.Mock).mockReturnValue(mockGetCurrencySymbol);

    (bonusesActions.FETCH_BS_BONUS_DETAILS as jest.Mock).mockResolvedValue(
      undefined
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() =>
      useBsBonusDetailsFetchCallback(bonusId)
    );

    expect(result.current.isFetchingDetails).toBe(false);
    expect(typeof result.current.fetchBonusDetails).toBe('function');
  });

  it('should call FETCH_BS_BONUS_DETAILS with correct parameters when isDisplayCurrencySymbol is false', async () => {
    const { result } = renderHook(() =>
      useBsBonusDetailsFetchCallback(bonusId)
    );

    await act(async () => {
      await result.current.fetchBonusDetails();
    });

    expect(bonusesActions.FETCH_BS_BONUS_DETAILS).toHaveBeenCalledWith({
      bonusId,
      currency: 'USD'
    });
  });

  it('should call FETCH_BS_BONUS_DETAILS with currency symbol when isDisplayCurrencySymbol is true', async () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      isDisplayCurrencySymbol: true
    });

    const { result } = renderHook(() =>
      useBsBonusDetailsFetchCallback(bonusId)
    );

    await act(async () => {
      await result.current.fetchBonusDetails();
    });

    expect(bonusesActions.FETCH_BS_BONUS_DETAILS).toHaveBeenCalledWith({
      bonusId,
      currency: 'USD',
      formattedCurrency: 'USD_SYMBOL'
    });

    expect(mockGetCurrencySymbol).toHaveBeenCalledWith('USD');
  });

  it('should handle errors and show error notification', async () => {
    (bonusesActions.FETCH_BS_BONUS_DETAILS as jest.Mock).mockRejectedValue(
      new Error('API error')
    );

    const { result } = renderHook(() =>
      useBsBonusDetailsFetchCallback(bonusId)
    );

    await act(async () => {
      await result.current.fetchBonusDetails();
    });

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );
    expect(result.current.isFetchingDetails).toBe(false);
  });
});
