import { renderHook, waitFor } from '@testing-library/react';
import { useGetInHouseJackpotSettings } from '@namespace/cms';
import { useNotifications } from '@namespace/notifications';
import { getJackpotWins } from '../api';
import { useShowInHouseJpWinNotificationAfterLogin } from '.';

jest.mock('../api', () => ({
  getJackpotWins: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGetInHouseJackpotSettings: jest.fn()
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('../../common/InHouseJackpotWinNotification', () => ({
  InHouseJackpotWinNotification: () => null
}));

jest.mock('@namespace/bonuses', () => ({
  jackpotWinsStates: {
    AVAILABLE: 'AVAILABLE'
  }
}));

describe('useShowInHouseJpWinNotificationAfterLogin', () => {
  const mockCustomNotification = jest.fn();
  const mockGetJackpotWins = getJackpotWins as jest.Mock;
  const mockUseSettings = useGetInHouseJackpotSettings as jest.Mock;
  const mockUseNotifications = useNotifications as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseSettings.mockReturnValue({
      winNotification: {
        isShowAfterLogin: true
      }
    });

    mockUseNotifications.mockReturnValue({
      customNotification: mockCustomNotification
    });
  });

  it('does not show notification if no jackpots returned', async () => {
    mockGetJackpotWins.mockResolvedValueOnce({
      status: 'success',
      data: { items: [] }
    });

    const { result } = renderHook(() =>
      useShowInHouseJpWinNotificationAfterLogin(true)
    );

    await waitFor(() => {
      expect(result.current).toBe(true);
    });

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('skips logic if winNotification.isShowAfterLogin is false', () => {
    mockUseSettings.mockReturnValue({
      winNotification: {
        isShowAfterLogin: false
      }
    });

    const { result } = renderHook(() =>
      useShowInHouseJpWinNotificationAfterLogin(true)
    );

    expect(result.current).toBe(false);
    expect(mockGetJackpotWins).not.toHaveBeenCalled();
  });

  it('skips logic if isShowAfterLoginNotifications param is false', () => {
    const { result } = renderHook(() =>
      useShowInHouseJpWinNotificationAfterLogin(false)
    );

    expect(result.current).toBe(false);
    expect(mockGetJackpotWins).not.toHaveBeenCalled();
  });

  it('sets logic completed if getJackpotWins throws an error', async () => {
    mockGetJackpotWins.mockRejectedValueOnce(new Error('API failure'));

    const { result } = renderHook(() =>
      useShowInHouseJpWinNotificationAfterLogin(true)
    );

    await waitFor(() => {
      expect(result.current).toBe(true);
    });

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });
});
