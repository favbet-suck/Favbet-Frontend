import { act, renderHook } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { bonusesActions } from '../../store';
import { useCrmBonusDetailsFetchCallback } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('../../store', () => ({
  bonusesActions: {
    FETCH_CRM_BONUS_DETAILS: jest.fn()
  }
}));

describe('useCrmBonusDetailsFetchCallback', () => {
  const mockErrorNotification = jest.fn();
  const mockT = jest.fn((key) => key);
  const mockPush = jest.fn();
  const bonusId = 'bonus-123';
  const bonusType = 'bonus';
  const bonusListUrl = '/bonuses';

  beforeEach(() => {
    (useI18n as jest.Mock).mockReturnValue({
      language: 'en',
      timezone: 'UTC',
      t: mockT
    });

    (useNotifications as jest.Mock).mockReturnValue({
      errorNotification: mockErrorNotification
    });

    (useHistory as jest.Mock).mockReturnValue({
      push: mockPush
    });

    (bonusesActions.FETCH_CRM_BONUS_DETAILS as jest.Mock).mockResolvedValue(
      undefined
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() =>
      useCrmBonusDetailsFetchCallback(bonusId, bonusType, bonusListUrl)
    );

    expect(result.current.isFetchingDetails).toBe(false);
    expect(typeof result.current.loadBonusDetails).toBe('function');
  });

  it('should call FETCH_CRM_BONUS_DETAILS with correct parameters', async () => {
    const { result } = renderHook(() =>
      useCrmBonusDetailsFetchCallback(bonusId, bonusType, bonusListUrl)
    );

    await act(async () => {
      result.current.loadBonusDetails();
    });

    expect(bonusesActions.FETCH_CRM_BONUS_DETAILS).toHaveBeenCalledWith({
      bonusType,
      bonusData: {
        bonus_id: bonusId,
        lang: 'en',
        time_zone: 'UTC'
      },
      noDataCallback: expect.any(Function)
    });
  });

  it('should handle errors and show error notification', async () => {
    (bonusesActions.FETCH_CRM_BONUS_DETAILS as jest.Mock).mockRejectedValue(
      new Error('API error')
    );

    const { result } = renderHook(() =>
      useCrmBonusDetailsFetchCallback(bonusId, bonusType, bonusListUrl)
    );

    await act(async () => {
      result.current.loadBonusDetails();
    });

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );
    expect(result.current.isFetchingDetails).toBe(false);
  });

  it('should work with different bonus types', async () => {
    const casinoType = 'casino';
    const { result } = renderHook(() =>
      useCrmBonusDetailsFetchCallback(bonusId, casinoType, bonusListUrl)
    );

    await act(async () => {
      result.current.loadBonusDetails();
    });

    expect(bonusesActions.FETCH_CRM_BONUS_DETAILS).toHaveBeenCalledWith({
      bonusType: casinoType,
      bonusData: {
        bonus_id: bonusId,
        lang: 'en',
        time_zone: 'UTC'
      },
      noDataCallback: expect.any(Function)
    });
  });
});
