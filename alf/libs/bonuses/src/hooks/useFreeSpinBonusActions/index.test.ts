import { MouseEvent } from 'react';
import { act, renderHook } from '@testing-library/react';
import { useStatuses } from '@namespace/account';
import { useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useGetGameURL, useNavigateToGameLaunch } from '@namespace/games';
import { setLocalStorageValue } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { accept } from '../../api/acceptBonus';
import { acceptWager } from '../../api/freeSpinBonuses';
import { bonusTab } from '../../constants';
import { normalizedFreeSpinBonus } from '../../mocks';
import { useActiveBsDepositBonusId } from '../../store';
import { fetchGameAndPrepare } from '../../utils/fetchGameAndPrepare';
import { useFreeSpinBonusActions } from './index';

jest.mock('@namespace/account', () => ({
  useStatuses: jest.fn()
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    BONUS_ACCEPT_CLICK: 'bonus_accept_click',
    DEPOSIT_BUTTON_CLICK: 'deposit_button_click',
    BONUS_WAGER_CLICK: 'bonus_wager_click',
    FREESPIN_LAUNCH_GAME: 'freespin_launch_game'
  },
  logAction: jest.fn(),
  useLogAmplitude: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(),
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/device', () => ({
  FORM_FACTORS_MAP: {
    MOBILE: 'mobile',
    DESKTOP: 'desktop'
  },
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/games', () => ({
  useGetGameURL: jest.fn(),
  useNavigateToGameLaunch: jest.fn(),
  REAL_MODE: 'real',
  LAUNCHED_FROM_BONUS: 'bonusLaunched'
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  setLocalStorageValue: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn().mockReturnValue({
    pathname: ''
  }),
  useI18n: jest.fn()
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('../../api/acceptBonus', () => ({
  accept: jest.fn()
}));

jest.mock('../../api/freeSpinBonuses', () => ({
  acceptWager: jest.fn()
}));

jest.mock('../../api/unselectBonusSystemBonus', () => ({
  unselectBonusSystemBonus: jest.fn()
}));
jest.mock('../../utils/fetchGameAndPrepare', () => ({
  fetchGameAndPrepare: jest.fn()
}));

jest.mock('../../store', () => ({
  useActiveBsDepositBonusId: jest.fn()
}));

describe('useFreeSpinBonusActions', () => {
  const mockPush = jest.fn();
  const mockSuccessNotification = jest.fn();
  const mockErrorNotification = jest.fn();
  const mockT = jest.fn((key) => key);
  const mockLogAmplitude = jest.fn();
  const mockGetGameURL = jest.fn();
  const mockStopPropagation = jest.fn();
  const mockNavigate = jest.fn();
  const mockUser = {
    activeWallet: {
      currency: 'USD'
    }
  };
  const mockEvent = {
    stopPropagation: mockStopPropagation
  } as unknown as MouseEvent;

  // Setup default mock values
  beforeEach(() => {
    useUserStore.setState(mockUser);

    (useHistory as jest.Mock).mockReturnValue({
      push: mockPush
    });

    (useNotifications as jest.Mock).mockReturnValue({
      successNotification: mockSuccessNotification,
      errorNotification: mockErrorNotification
    });

    (useI18n as jest.Mock).mockReturnValue({
      t: mockT,
      language: 'en',
      f: {
        getFormats: () => ({}),
        getDateTime: () => ({
          toFormat: () => '2023-01-01'
        })
      }
    });

    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isMobile: false,
      isTablet: false
    });

    (useGeneralRoutes as jest.Mock).mockReturnValue({
      deposit: '/deposit',
      casinoWager: '/casino-wager',
      createWallet: '/create-wallet',
      games: '/games',
      casinoBonusDetails: '/casino-bonus-details',
      profilePage: '/profile'
    });

    (useStatuses as jest.Mock).mockReturnValue({
      isNotVerified: false,
      isNeedSetupLimits: false
    });

    (useOtherSettings as jest.Mock).mockReturnValue({
      isBonusSliderCRMBonusClickable: true
    });

    (useActiveBsDepositBonusId as jest.Mock).mockReturnValue(null);

    (useLogAmplitude as jest.Mock).mockReturnValue(mockLogAmplitude);

    (useGetGameURL as jest.Mock).mockReturnValue(mockGetGameURL);
    (useNavigateToGameLaunch as jest.Mock).mockReturnValue(mockNavigate);
  });

  it('should return the correct interface', () => {
    const { result } = renderHook(() =>
      useFreeSpinBonusActions({
        bonus: normalizedFreeSpinBonus
      })
    );

    expect(result.current).toHaveProperty('acceptFreeSpin');
    expect(result.current).toHaveProperty('openDetails');
    expect(result.current).toHaveProperty('isRequestProcessing');
    expect(typeof result.current.acceptFreeSpin).toBe('function');
    expect(typeof result.current.openDetails).toBe('function');
    expect(typeof result.current.isRequestProcessing).toBe('boolean');
  });

  it('should handle accept bonus successfully', async () => {
    const mockMessage = 'success.message';
    (accept as jest.Mock).mockResolvedValue(mockMessage);
    const acceptableBonus = {
      ...normalizedFreeSpinBonus,
      isCanAccept: true,
      isPotential: false
    };

    const mockOnAccept = jest.fn();

    const { result } = renderHook(() =>
      useFreeSpinBonusActions({
        bonus: acceptableBonus,
        onAccept: mockOnAccept
      })
    );

    await act(async () => await result.current.acceptFreeSpin(mockEvent));

    expect(mockStopPropagation).toHaveBeenCalled();
    expect(accept).toHaveBeenCalledWith(
      {
        bonus_id: acceptableBonus.bonusId,
        lang: 'en',
        platform: 'desktop'
      },
      bonusTab.casino
    );
    expect(mockSuccessNotification).toHaveBeenCalledWith(mockMessage);
    expect(mockOnAccept).toHaveBeenCalledWith(acceptableBonus, 'desktop');
    expect(mockLogAmplitude).toHaveBeenCalled();
  });

  it('should handle accept wager successfully', async () => {
    const mockMessage = 'success.message';
    (acceptWager as jest.Mock).mockResolvedValue(mockMessage);

    const mockOnWagerAccept = jest.fn();
    const testBonus = {
      ...normalizedFreeSpinBonus,
      isNoWallet: false,
      isPotential: false,
      isShowWagerButton: false,
      isWagerAvailable: true,
      isCanAccept: false,
      isReleased: false
    };

    const { result } = renderHook(() =>
      useFreeSpinBonusActions({
        bonus: testBonus,
        onWagerAccept: mockOnWagerAccept
      })
    );

    await act(async () => result.current.acceptFreeSpin(mockEvent));

    expect(mockStopPropagation).toHaveBeenCalled();
    expect(acceptWager).toHaveBeenCalledWith(
      testBonus.bonusId,
      'en',
      'desktop'
    );
    expect(mockSuccessNotification).toHaveBeenCalledWith(mockMessage);
    expect(mockOnWagerAccept).toHaveBeenCalledWith(testBonus, 'desktop');
  });

  it('should redirect to create wallet page if isNoWallet is true', async () => {
    const testBonus = {
      ...normalizedFreeSpinBonus,
      isNoWallet: true,
      isPotential: false,
      isShowWagerButton: false,
      isWagerAvailable: false,
      isCanAccept: false,
      isReleased: false
    };

    const { result } = renderHook(() =>
      useFreeSpinBonusActions({
        bonus: testBonus
      })
    );

    await act(async () => await result.current.acceptFreeSpin(mockEvent));

    expect(mockStopPropagation).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith('/create-wallet');
  });

  it('should handle potential bonus correctly', async () => {
    const mockMessage = 'success.message';
    (acceptWager as jest.Mock).mockResolvedValue(mockMessage);

    const testBonus = {
      ...normalizedFreeSpinBonus,
      isNoWallet: false,
      isPotential: true,
      isShowWagerButton: false,
      isWagerAvailable: false,
      isCanAccept: false,
      isReleased: false
    };

    const { result } = renderHook(() =>
      useFreeSpinBonusActions({
        bonus: testBonus
      })
    );

    await act(async () => await result.current.acceptFreeSpin(mockEvent));

    expect(mockStopPropagation).toHaveBeenCalled();
    expect(setLocalStorageValue).toHaveBeenCalled();
    expect(mockLogAmplitude).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith('/deposit');
  });

  it('should redirect to wager page if isShowWagerButton is true', async () => {
    const testBonus = {
      ...normalizedFreeSpinBonus,
      isNoWallet: false,
      isPotential: false,
      isShowWagerButton: true,
      isWagerAvailable: false,
      isCanAccept: false,
      isReleased: false
    };

    const { result } = renderHook(() =>
      useFreeSpinBonusActions({
        bonus: testBonus
      })
    );

    await act(async () => result.current.acceptFreeSpin(mockEvent));

    expect(mockStopPropagation).toHaveBeenCalled();
    expect(mockLogAmplitude).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith('/casino-wager');
  });

  it('should launch game if isReleased is true', async () => {
    const gameUrl = '/game/123';
    mockGetGameURL.mockReturnValue(gameUrl);

    (fetchGameAndPrepare as jest.Mock).mockReturnValueOnce({
      gameId: '123',
      providerId: 'provider123'
    });

    const testBonus = {
      ...normalizedFreeSpinBonus,
      isNoWallet: false,
      isPotential: false,
      isShowWagerButton: false,
      isWagerAvailable: false,
      isCanAccept: false,
      isReleased: true,
      isGameManagement: true,
      gameCode: 123,
      serviceId: 'provider123'
    };

    const { result } = renderHook(() =>
      useFreeSpinBonusActions({
        bonus: testBonus
      })
    );

    await act(async () => await result.current.acceptFreeSpin(mockEvent));

    expect(mockStopPropagation).toHaveBeenCalled();
    expect(fetchGameAndPrepare).toHaveBeenCalled();
    expect(mockGetGameURL).toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith(gameUrl);
  });

  it('should open bonus details', () => {
    const { result } = renderHook(() =>
      useFreeSpinBonusActions({
        bonus: normalizedFreeSpinBonus
      })
    );

    act(() => result.current.openDetails());

    expect(mockPush).toHaveBeenCalledWith('/casino-bonus-details/10476238');
  });

  it('should not open bonus details if isActivation is true', () => {
    const testBonus = {
      ...normalizedFreeSpinBonus,
      isActivation: true
    };

    const { result } = renderHook(() =>
      useFreeSpinBonusActions({
        bonus: testBonus
      })
    );

    act(() => result.current.openDetails());

    expect(mockPush).not.toHaveBeenCalled();
  });

  it('should handle errors during wager accept', async () => {
    const error = new Error('error.message');
    (acceptWager as jest.Mock).mockRejectedValue(error);

    const testBonus = {
      ...normalizedFreeSpinBonus,
      isNoWallet: false,
      isPotential: false,
      isShowWagerButton: false,
      isWagerAvailable: true,
      isCanAccept: false,
      isReleased: false
    };

    const { result } = renderHook(() =>
      useFreeSpinBonusActions({
        bonus: testBonus
      })
    );

    await act(async () => await result.current.acceptFreeSpin(mockEvent));

    expect(mockErrorNotification).toHaveBeenCalledWith('error.message');
  });
});
