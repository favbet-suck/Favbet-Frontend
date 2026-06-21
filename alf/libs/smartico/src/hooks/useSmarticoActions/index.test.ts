/* eslint-disable no-underscore-dangle */
import { renderHook, waitFor } from '@testing-library/react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory, useRouteParams, useSearchParams } from '@namespace/router';
import { useLogout, USER_ROLES } from '@namespace/user';
import { useUserInfoLoaded, useUserStore } from '@namespace/user/src/store';
import { getSmarticoAccessCheck } from '../../api/getSmarticoAccessCheck';
import { SMARTICO_USER_ERROR_CODE } from '../../constants';
import { extractActionType } from '../../utils/extractActionType';
import { useSmarticoActions } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(),
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/bonuses', () => ({
  bonusesActions: {},
  jackpotWinsStates: { AVAILABLE: 'available' }
}));

jest.mock('@namespace/layout', () => ({
  WRAPPER_TYPES: {
    PRE_MATCH_ROUTES_WRAPPER: 'PRE_MATCH_ROUTES_WRAPPER'
  }
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn(),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn(),
  NOTIFICATION_TYPES: { BET_LIMIT: 'BET_LIMIT' },
  notificationsActions: {
    removeNotification: jest.fn()
  }
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(),
  useRouteParams: jest.fn(),
  useSearchParams: jest.fn()
}));

jest.mock('@namespace/user', () => ({
  ...jest.requireActual('@namespace/user'),
  useLogout: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => ({
  ...jest.requireActual('@namespace/user/src/store'),
  useUserInfoLoaded: jest.fn(),
  cryptoRateActions: {
    LOAD_CRYPTO_RATE: jest.fn()
  }
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('../../api/getSmarticoAccessCheck', () => ({
  getSmarticoAccessCheck: jest.fn()
}));

jest.mock('../../constants', () => ({
  SMARTICO_USER_ERROR_CODE: {
    TERRORIST: 'TERRORIST',
    WITH_LIMIT_MAX_BET: 'WITH_LIMIT_MAX_BET'
  }
}));

jest.mock('../../utils/extractActionType', () => ({
  extractActionType: jest.fn()
}));

interface WindowWithSmartico {
  _smartico?: {
    dp?: (deepLink: string) => void;
    on?: (event: string, callback: () => void) => void;
  };
}

describe('useSmarticoActions', () => {
  const mockPush = jest.fn();
  const mockLogout = jest.fn();
  const mockCustomNotification = jest.fn();
  const mockSmarticoDp = jest.fn();
  const mockSmarticoOn = jest.fn();

  beforeEach(() => {
    useUserStore.setState({ role: USER_ROLES.USER });
    (useHistory as jest.Mock).mockReturnValue({ push: mockPush });
    (useLogout as jest.Mock).mockReturnValue({ logout: mockLogout });
    (useNotifications as jest.Mock).mockReturnValue({
      customNotification: mockCustomNotification
    });
    (useUserInfoLoaded as jest.Mock).mockReturnValue({ userInfoLoaded: true });

    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/promos/promotions/all'
    });
    (useSearchParams as jest.Mock).mockReturnValue({ sFrame: 'loyalty' });
    (useRouteParams as jest.Mock).mockReturnValue({});
    (extractActionType as jest.Mock).mockReturnValue('loyalty');

    (useGeneralRoutes as jest.Mock).mockReturnValue({
      login: '/login',
      promotions: '/promos/promotions/all'
    });

    (useOtherSettings as jest.Mock).mockReturnValue({
      smarticoDeepLinks: { loyalty: 'dp:gf' }
    });

    (getSmarticoAccessCheck as jest.Mock).mockResolvedValue({
      status: 'success',
      errorCode: null
    });

    const win = window as unknown as WindowWithSmartico;
    win._smartico = {
      dp: mockSmarticoDp,
      on: mockSmarticoOn
    };
  });

  afterEach(() => {
    delete (window as unknown as WindowWithSmartico)._smartico;
  });

  it('should redirect to login when user is not logged in', async () => {
    useUserStore.setState({ role: USER_ROLES.GUEST });

    renderHook(() => useSmarticoActions());

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith(
        '/login?redirectUrl=/promos/promotions/all?sFrame=loyalty'
      );
    });
  });

  it('should not do anything when no smartico frame', () => {
    (useSearchParams as jest.Mock).mockReturnValue({});

    renderHook(() => useSmarticoActions());

    expect(mockPush).not.toHaveBeenCalled();
    expect(getSmarticoAccessCheck).not.toHaveBeenCalled();
  });

  it('should logout user when terrorist error code', async () => {
    (getSmarticoAccessCheck as jest.Mock).mockResolvedValue({
      status: 'error',
      errorCode: SMARTICO_USER_ERROR_CODE.TERRORIST
    });

    renderHook(() => useSmarticoActions());

    await waitFor(() => {
      expect(mockLogout).toHaveBeenCalled();
    });
  });

  it('should show bet limit notification for max bet error', async () => {
    (getSmarticoAccessCheck as jest.Mock).mockResolvedValue({
      status: 'error',
      errorCode: SMARTICO_USER_ERROR_CODE.WITH_LIMIT_MAX_BET
    });

    renderHook(() => useSmarticoActions());

    await waitFor(() => {
      expect(mockCustomNotification).toHaveBeenCalled();
      expect(mockPush).toHaveBeenCalledWith('/promos/promotions/all');
    });
  });

  it('should redirect to restricted access page for other errors', async () => {
    (getSmarticoAccessCheck as jest.Mock).mockResolvedValue({
      status: 'error',
      errorCode: 12
    });

    renderHook(() => useSmarticoActions());

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/restricted-access?sErrorCode=12');
    });
  });

  it('should start smartico script on success', async () => {
    renderHook(() => useSmarticoActions());

    await waitFor(() => {
      expect(mockSmarticoDp).toHaveBeenCalledWith('dp:gf');
    });
  });

  it('should handle game page navigation', async () => {
    (useRouteParams as jest.Mock).mockReturnValue({
      gameCode: 'gates-of-olympus-super-scatter',
      provider: 'pragmatic-play'
    });

    (useLocation as jest.Mock).mockReturnValue({
      pathname: '/casino/show-game/provider/game'
    });

    renderHook(() => useSmarticoActions());

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/?sFrame=loyalty');
    });
  });

  it('should set up close callback for smartico', async () => {
    renderHook(() => useSmarticoActions());

    await waitFor(() => {
      expect(mockSmarticoOn).toHaveBeenCalledWith(
        'gf_closing',
        expect.any(Function)
      );
    });
  });

  it('should handle missing smartico config', async () => {
    delete (window as unknown as WindowWithSmartico)._smartico;

    expect(() => {
      renderHook(() => useSmarticoActions());
    }).not.toThrow();
  });
});
