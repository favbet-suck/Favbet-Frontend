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
import { useLudomanInVerification } from '@namespace/user';
import { useIsAddictedUser, useIsLoggedIn } from '@namespace/user/src/store';

export const useGameControls = ({
  serviceURL,
  game,
  controlsMode = CONTROL_MODE_TYPES.REDIRECT,
  onUnAuthorizedPlay,
  onCancelUnAuthorizedPlay,
  setIsDisplayUnavailableScreen,
  onGameClick = noop,
  gameIndex = 0,
  casinoType,
  backTo
}) => {
  const { gameCode, provider, hasDemoSupport } = game;
  const isLoggedIn = useIsLoggedIn();
  const getGameURL = useGetGameURL();
  const navigateToGameLaunch = useNavigateToGameLaunch();
  const isAddictedUser = useIsAddictedUser();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const actualServiceURL = serviceURL || lobbyPageUrl; // TODO: take only from serviceURL ?
  const { showNotification: showLudomanNotification } =
    useLudomanInVerification();

  const launchGame = useCallback(
    (mode) => {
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
      navigateToGameLaunch
    ]
  );

  const launchDemo = useCallback(() => launchGame(DEMO_MODE), [launchGame]);

  const launchReal = useCallback(() => launchGame(REAL_MODE), [launchGame]);

  const onRealPlayClick = useCallback(() => {
    if (setIsDisplayUnavailableScreen) {
      setIsDisplayUnavailableScreen(true);
    } else if (!isLoggedIn && onUnAuthorizedPlay) {
      onUnAuthorizedPlay();
    } else if (onCancelUnAuthorizedPlay) {
      onCancelUnAuthorizedPlay();
      showLudomanNotification();
      launchReal();
    } else {
      showLudomanNotification();
      launchReal();
    }
  }, [
    onUnAuthorizedPlay,
    launchReal,
    isLoggedIn,
    showLudomanNotification,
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
