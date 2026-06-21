import { useCallback } from 'react';
import { noop } from 'lodash-es';
import {
  CONTROL_MODE_TYPES,
  DEMO_MODE,
  REAL_MODE,
  useGetGameURL,
  useGetLobbyPageUrl
} from '@namespace/games';
import { useHistory } from '@namespace/router';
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
  const { push, replace } = useHistory();
  const isLoggedIn = useIsLoggedIn();
  const getGameURL = useGetGameURL();
  const isAddictedUser = useIsAddictedUser();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const actualServiceURL = serviceURL || lobbyPageUrl; // TODO: take only from serviceURL ?
  const { showNotification: showLudomanNotification } =
    useLudomanInVerification();

  const launchGame = useCallback(
    (mode, isPlayModeInSearch) => {
      onGameClick({
        isDemo: mode === DEMO_MODE,
        gameName: game.gameCode,
        casinoProvider: game.provider,
        gameOrder: gameIndex || 'preview',
        casinoType
      });
      const launchURL = getGameURL(
        {
          gameCode,
          gameProvider: provider,
          playMode: mode,
          serviceURL: actualServiceURL,
          type: 'launch',
          backTo
        },
        {
          isPlayModeInSearch: isPlayModeInSearch === false ? false : undefined
        }
      );

      if (controlsMode === CONTROL_MODE_TYPES.LAUNCH) {
        replace(launchURL);

        return;
      }

      push(launchURL);
    },
    [
      replace,
      push,
      actualServiceURL,
      gameCode,
      provider,
      controlsMode,
      getGameURL,
      backTo
    ]
  );

  const launchDemo = useCallback(
    (isPlayModeInSearch) => launchGame(DEMO_MODE, isPlayModeInSearch),
    [launchGame]
  );

  const launchReal = useCallback(
    (isPlayModeInSearch) => launchGame(REAL_MODE, isPlayModeInSearch),
    [launchGame]
  );

  const onRealPlayClick = useCallback(
    (isPlayModeInSearch) => {
      if (setIsDisplayUnavailableScreen) {
        setIsDisplayUnavailableScreen(true);
      } else if (!isLoggedIn && onUnAuthorizedPlay) {
        onUnAuthorizedPlay();
      } else if (onCancelUnAuthorizedPlay) {
        onCancelUnAuthorizedPlay();
        showLudomanNotification();
        launchReal(isPlayModeInSearch);
      } else {
        showLudomanNotification();
        launchReal(isPlayModeInSearch);
      }
    },
    [
      onUnAuthorizedPlay,
      launchReal,
      isLoggedIn,
      showLudomanNotification,
      setIsDisplayUnavailableScreen,
      onCancelUnAuthorizedPlay
    ]
  );

  const onDemoPlayClick = useCallback(
    (isPlayModeInSearch) => {
      if (!hasDemoSupport) {
        return;
      }

      if (isAddictedUser && setIsDisplayUnavailableScreen) {
        setIsDisplayUnavailableScreen(true);
      } else if (onCancelUnAuthorizedPlay) {
        onCancelUnAuthorizedPlay();
        launchDemo(isPlayModeInSearch);
      } else {
        launchDemo(isPlayModeInSearch);
      }
    },
    [isAddictedUser, launchDemo, onCancelUnAuthorizedPlay]
  );

  return { onRealPlayClick, onDemoPlayClick };
};
