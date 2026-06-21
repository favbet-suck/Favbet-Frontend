import { useCallback } from 'react';
import { noop } from 'lodash-es';
import {
  CONTROL_MODE_TYPES,
  DEMO_MODE,
  REAL_MODE,
  useGetGameURL,
  useGetLobbyPageUrl,
  useNavigateToGameLaunch
} from '@namespace/games';
import {
  CasinoTypeUnion,
  GameModeUnion,
  INormalizedGame,
  OnGameClick
} from '@namespace/games/src/types';
import {
  useIsAddictedUser,
  useIsFreeToPlayUser,
  useIsLoggedIn
} from '@namespace/user/src/store';

type UseGameControlsProps = {
  serviceURL?: string;
  game: INormalizedGame;
  controlsMode?: string;
  onUnAuthorizedPlay?: () => void;
  onCancelUnAuthorizedPlay?: () => void;
  setIsDisplayUnavailableScreen?: (value: boolean) => void;
  onGameClick?: OnGameClick;
  gameIndex?: string | number;
  casinoType?: CasinoTypeUnion;
  backTo?: string;
};

export const useGameControls = ({
  serviceURL,
  game,
  controlsMode = CONTROL_MODE_TYPES.REDIRECT,
  onUnAuthorizedPlay,
  onCancelUnAuthorizedPlay = (): void => {},
  setIsDisplayUnavailableScreen,
  onGameClick = noop,
  gameIndex = 0,
  casinoType,
  backTo
}: UseGameControlsProps) => {
  const { gameCode, provider, hasDemoSupport } = game;
  const isLoggedIn = useIsLoggedIn();
  const isAddictedUser = useIsAddictedUser();
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const getGameURL = useGetGameURL();
  const navigateToGameLaunch = useNavigateToGameLaunch();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const actualServiceURL = serviceURL || lobbyPageUrl; // TODO: take only from serviceURL ?

  const launchGame = useCallback(
    (mode: GameModeUnion) => {
      onGameClick({
        isDemo: mode === DEMO_MODE,
        gameName: game.gameCode,
        casinoProvider: game.provider,
        gameOrder: gameIndex || 'preview',
        launchGameId: game.launchGameId,
        casinoType
      });
      const launchURL = getGameURL({
        gameCode,
        gameProvider: provider,
        playMode: mode,
        serviceURL: actualServiceURL,
        type: 'launch',
        backTo
      });

      navigateToGameLaunch(launchURL, {
        isReplace: controlsMode === CONTROL_MODE_TYPES.LAUNCH
      });
    },
    [
      actualServiceURL,
      gameCode,
      provider,
      controlsMode,
      getGameURL,
      backTo,
      navigateToGameLaunch,
      onGameClick
    ]
  );

  const launchDemo = useCallback(() => launchGame(DEMO_MODE), [launchGame]);

  const launchReal = useCallback(() => launchGame(REAL_MODE), [launchGame]);

  const onRealPlayClick = useCallback(() => {
    if (!isFreeToPlayUser && setIsDisplayUnavailableScreen) {
      setIsDisplayUnavailableScreen(true);
    } else if (!isLoggedIn && onUnAuthorizedPlay) {
      onUnAuthorizedPlay();
    } else if (onCancelUnAuthorizedPlay) {
      onCancelUnAuthorizedPlay();
      launchReal();
    } else {
      launchReal();
    }
  }, [
    isFreeToPlayUser,
    onUnAuthorizedPlay,
    launchReal,
    isLoggedIn,
    setIsDisplayUnavailableScreen,
    onCancelUnAuthorizedPlay
  ]);

  const onDemoPlayClick = useCallback(() => {
    if (!hasDemoSupport) {
      return;
    }

    if (isAddictedUser && setIsDisplayUnavailableScreen) {
      setIsDisplayUnavailableScreen(true);
    } else if (onCancelUnAuthorizedPlay) {
      onCancelUnAuthorizedPlay();
      launchDemo();
    } else {
      launchDemo();
    }
  }, [isAddictedUser, launchDemo, onCancelUnAuthorizedPlay]);

  return { onRealPlayClick, onDemoPlayClick };
};
