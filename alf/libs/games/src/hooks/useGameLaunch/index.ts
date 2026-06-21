import { useCallback, useEffect } from 'react';
import { useRouteParams, useSearchParams } from '@namespace/router';
import {
  useIsFreeToPlayUser,
  useUserInfoLoaded
} from '@namespace/user/src/store';
import { DEMO_MODE, REAL_MODE } from '../../constants';
import { CasinoTypeUnion, GameModeUnion, INormalizedGame } from '../../types';
import { useGetGameURL } from '../useGetGameURL';
import { useGetLobbyPageUrl } from '../useGetLobbyPageUrl';
import { useNavigateToGameLaunch } from '../useNavigateToGameLaunch';

type UseGameLaunchProps = {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
};

type UseGameLaunchReturn = {
  handlePlayModeClick: (playMode: GameModeUnion) => void;
};

export const useGameLaunch = ({
  game,
  casinoType
}: UseGameLaunchProps): UseGameLaunchReturn => {
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const { gameCode, provider } = useRouteParams(
    `/:service/show-game/:provider/:gameCode`
  );
  const { playMode = DEMO_MODE, redirectUrl = '' } = useSearchParams();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const getGameURL = useGetGameURL();
  const navigateToGameLaunch = useNavigateToGameLaunch();
  const isFreeToPlayUser = useIsFreeToPlayUser();

  useEffect(() => {
    if (game && userInfoLoaded && !redirectUrl) {
      if (playMode === REAL_MODE && !isLoggedIn) {
        const gameUrl = getGameURL({
          gameCode,
          gameProvider: provider,
          playMode: REAL_MODE,
          serviceURL: lobbyPageUrl,
          type: 'launch'
        });
        navigateToGameLaunch(gameUrl, { isReplace: true });
      } else if (playMode === DEMO_MODE && isFreeToPlayUser) {
        const gameUrl = getGameURL({
          gameCode,
          gameProvider: provider,
          playMode,
          serviceURL: lobbyPageUrl,
          type: 'launch'
        });

        navigateToGameLaunch(gameUrl, { isReplace: true });
      }
    }
  }, [
    isLoggedIn,
    playMode,
    redirectUrl,
    game,
    gameCode,
    provider,
    getGameURL,
    lobbyPageUrl,
    navigateToGameLaunch,
    isFreeToPlayUser,
    userInfoLoaded
  ]);

  const handlePlayModeClick = useCallback(
    (propsPlayMode: GameModeUnion) => {
      if (!game || !provider) {
        return;
      }

      const gameUrl = getGameURL({
        gameCode,
        gameProvider: provider,
        playMode: propsPlayMode,
        serviceURL: lobbyPageUrl,
        type: 'launch'
      });

      navigateToGameLaunch(gameUrl, { isReplace: true });
    },
    [game, gameCode, getGameURL, lobbyPageUrl, navigateToGameLaunch, provider]
  );

  return {
    handlePlayModeClick
  };
};
