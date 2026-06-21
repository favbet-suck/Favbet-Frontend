import { renderHook } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { useDynamicAuthRouterReplacer } from '@namespace/router';
import { USER_ROLES } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import { GetGameURLArgsType } from './types';
import { useGetGameURL } from './useGetGameURL';

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isDesktop: true
  }))
}));

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirectUrl=',
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  formatAsUriParameters:
    jest.requireActual('@namespace/helpers').formatAsUriParameters,
  parseSearchParams: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn().mockReturnValue({}),
  useDynamicAuthRouterReplacer: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    gameLauncher: '/launch',
    gamePreview: '/show-game',
    login: '/login',
    test: '/test'
  }),
  useOtherSettings: jest.fn(() => ({
    isRedirectToRegisterIfPageNotAllowedBySegment: false
  }))
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn().mockReturnValue({})
}));

beforeEach(() => {
  (useDynamicAuthRouterReplacer as jest.Mock).mockReturnValue(() => '/login');
});

describe('@games/hooks/useGetGameURL', () => {
  it('with unlogined user, should return link to login with redirectURL', async () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: false,
      isMobile: true
    });

    const { result } = renderHook(() => useGetGameURL());

    const link = result.current({
      gameCode: 'blackjack',
      gameProvider: 'egt',
      playMode: 'real',
      serviceURL: '/casino',
      type: 'launch'
    });

    expect(link).toBe(
      '/login?redirectUrl=/casino/launch/egt/blackjack%3FplayMode%3Dreal'
    );
  });

  it('with unlogined user, and demo mode, should return link to game', async () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: false,
      isMobile: true
    });

    const { result } = renderHook(() => useGetGameURL());

    const link = result.current({
      gameCode: 'blackjack',
      gameProvider: 'egt',
      playMode: 'demo',
      serviceURL: '/casino',
      type: 'launch'
    });

    expect(link).toBe('/casino/launch/egt/blackjack');
  });

  it('with logined user, and demo mode, and isPlayModeInSearch should return link to game without params', async () => {
    const { result } = renderHook(() => useGetGameURL());

    const link = result.current(
      {
        gameCode: 'blackjack',
        gameProvider: 'egt',
        playMode: 'demo',
        serviceURL: '/casino',
        type: 'launch'
      },
      { isPlayModeInSearch: false }
    );

    expect(link).toBe('/casino/launch/egt/blackjack');
  });

  it.skip('with unlogined user, and without playMode, should return link to game preview', async () => {
    const { result } = renderHook(() => useGetGameURL());

    const link = result.current({
      gameCode: 'blackjack',
      gameProvider: 'egt',
      playMode: '',
      serviceURL: '/casino',
      type: 'preview'
    } as unknown as GetGameURLArgsType);

    expect(link).toBe('/casino/show-game/egt/blackjack/');
  });

  it.skip('with unlogined user, and without playMode and gamePreview, should return link to service', async () => {
    const { result } = renderHook(() => useGetGameURL());

    const link = result.current({
      gameCode: 'blackjack',
      gameProvider: 'egt',
      playMode: '',
      serviceURL: '/casino',
      type: 'preview'
    } as unknown as GetGameURLArgsType);

    expect(link).toBe('/casino/show-game/egt/blackjack/');
  });

  it('with logined user, and not desktop, should return link to gameLauncher', async () => {
    (useDeviceStore as unknown as jest.Mock).mockReturnValue({
      isDesktop: false,
      isMobile: true
    });

    useUserStore.setState({ role: USER_ROLES.USER });
    const { result } = renderHook(() => useGetGameURL());

    const link = result.current({
      gameCode: 'blackjack',
      gameProvider: 'egt',
      playMode: 'real',
      serviceURL: '/casino',
      type: 'launch'
    });

    expect(link).toBe('/casino/launch/egt/blackjack?playMode=real');
  });

  it('with logined user, should return link to game', async () => {
    useUserStore.setState({ role: USER_ROLES.USER });
    const { result } = renderHook(() => useGetGameURL());

    const link = result.current({
      gameCode: 'blackjack',
      gameProvider: 'egt',
      playMode: 'real',
      serviceURL: '/casino',
      type: 'launch'
    });

    expect(link).toBe('/casino/launch/egt/blackjack?playMode=real');
  });

  it.skip('with unlogined user, should return link to login, with back url to preview', async () => {
    const { result } = renderHook(() => useGetGameURL());

    const link = result.current({
      gameCode: 'blackjack',
      gameProvider: 'egt',
      playMode: 'real',
      serviceURL: '/casino',
      type: 'previewLogin'
    });

    expect(link).toBe('/login?redirectUrl=/casino/show-game/egt/blackjack/');
  });
});
