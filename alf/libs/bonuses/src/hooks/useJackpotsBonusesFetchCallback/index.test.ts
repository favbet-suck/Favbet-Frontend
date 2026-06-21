import { act, renderHook } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { bonusesActions } from '../../store';
import { useJackpotsBonusesFetchCallback } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('../../store', () => ({
  bonusesActions: {
    FETCH_JACKPOT_WINS: jest.fn()
  }
}));

describe('useJackpotsBonusesFetchCallback', () => {
  const mockErrorNotification = jest.fn();
  const mockT = jest.fn((key) => key);

  beforeEach(() => {
    (useI18n as jest.Mock).mockReturnValue({
      t: mockT
    });

    (useNotifications as jest.Mock).mockReturnValue({
      errorNotification: mockErrorNotification
    });

    (bonusesActions.FETCH_JACKPOT_WINS as jest.Mock).mockResolvedValue(
      undefined
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() => useJackpotsBonusesFetchCallback());

    expect(result.current.isFetching).toBe(false);
    expect(typeof result.current.loadJackpotsWins).toBe('function');
  });

  it('should call FETCH_JACKPOT_WINS when loadJackpotsWins is called', async () => {
    const { result } = renderHook(() => useJackpotsBonusesFetchCallback());

    expect(result.current.isFetching).toBe(false);

    await act(async () => await result.current.loadJackpotsWins());

    expect(bonusesActions.FETCH_JACKPOT_WINS).toHaveBeenCalled();
    expect(result.current.isFetching).toBe(false);
  });

  it('should handle errors in loadJackpotsWins', async () => {
    (bonusesActions.FETCH_JACKPOT_WINS as jest.Mock).mockRejectedValue(
      new Error('API error')
    );

    const { result } = renderHook(() => useJackpotsBonusesFetchCallback());

    await act(async () => await result.current.loadJackpotsWins());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_6'
    );

    expect(result.current.isFetching).toBe(false);
  });
});
