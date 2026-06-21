import { useContext } from 'react';
import { act, renderHook } from '@testing-library/react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { acceptJackpotWin } from '@namespace/games/src/hooks/api/acceptJackpotWin';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { normalizedJackpotWin } from '../../mocks';
import { useJackpotWinBonusActions } from './index';

jest.mock('react', () => {
  const originalReact = jest.requireActual('react');
  return {
    ...originalReact,
    useContext: jest.fn()
  };
});

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    BONUS_ACCEPT_CLICK: 'bonus_accept_click'
  },
  useLogAmplitude: jest.fn()
}));

jest.mock('@namespace/games/src/hooks/api/acceptJackpotWin', () => ({
  acceptJackpotWin: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

describe('useJackpotWinBonusActions', () => {
  const mockErrorNotification = jest.fn();
  const mockT = jest.fn((key) => key);
  const mockLogAmplitude = jest.fn();
  const mockOnAccept = jest.fn();
  const mockUser = {
    registrationDate: '2023-01-01T00:00:00Z'
  };

  beforeEach(() => {
    jest.clearAllMocks();

    (useContext as jest.Mock).mockReturnValue([mockUser]);

    (useI18n as jest.Mock).mockReturnValue({
      t: mockT,
      f: {
        getFormats: () => ({
          API_WITH_TIME: 'yyyy-MM-dd HH:mm:ss'
        }),
        getDateTime: () => ({
          toFormat: () => '2023-01-01 00:00:00'
        })
      }
    });

    (useNotifications as jest.Mock).mockReturnValue({
      errorNotification: mockErrorNotification
    });

    (useLogAmplitude as jest.Mock).mockReturnValue(mockLogAmplitude);

    (acceptJackpotWin as jest.Mock).mockResolvedValue(undefined);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() =>
      useJackpotWinBonusActions(normalizedJackpotWin)
    );

    expect(result.current.isRequestProcessing).toBe(false);
    expect(typeof result.current.handleClick).toBe('function');
  });

  it('should call acceptJackpotWin with correct bonus ID when handleClick is called', async () => {
    const { result } = renderHook(() =>
      useJackpotWinBonusActions(normalizedJackpotWin)
    );

    await act(async () => await result.current.handleClick());

    expect(acceptJackpotWin).toHaveBeenCalledWith(normalizedJackpotWin.bonusId);
  });

  it('should log analytics event after API call', async () => {
    const { result } = renderHook(() =>
      useJackpotWinBonusActions(normalizedJackpotWin)
    );

    await act(async () => await result.current.handleClick());

    expect(mockLogAmplitude).toHaveBeenCalledWith({
      actionName: LOG_ACTIONS.BONUS_ACCEPT_CLICK,
      attributes: {
        bonus_option: 'jackpot',
        registration_date: '2023-01-01 00:00:00'
      }
    });
  });

  it('should call onAccept callback after successful API call', async () => {
    const { result } = renderHook(() =>
      useJackpotWinBonusActions(normalizedJackpotWin, mockOnAccept)
    );

    await act(async () => {
      await result.current.handleClick();
    });

    expect(mockOnAccept).toHaveBeenCalled();
  });

  it('should handle API errors and show error notification', async () => {
    (acceptJackpotWin as jest.Mock).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() =>
      useJackpotWinBonusActions(normalizedJackpotWin)
    );

    await act(async () => await result.current.handleClick());

    expect(mockErrorNotification).toHaveBeenCalledWith(
      'accountingMessages.accounting_error_18'
    );
    expect(result.current.isRequestProcessing).toBe(false);
  });

  it('should call onAccept callback even after API error', async () => {
    (acceptJackpotWin as jest.Mock).mockRejectedValue(new Error('API error'));

    const { result } = renderHook(() =>
      useJackpotWinBonusActions(normalizedJackpotWin, mockOnAccept)
    );

    await act(async () => await result.current.handleClick());

    expect(mockOnAccept).toHaveBeenCalled();
  });
});
