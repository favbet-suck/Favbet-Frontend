import { useCallback } from 'react';
import { useStatuses } from '@namespace/account';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { useRouteParams, useSearchParams } from '@namespace/router';
import {
  DEMO_MODE,
  LAUNCHED_FROM_INHOUSE_JACKPOT,
  REAL_MODE
} from '../../../../constants';
import { useGetGameURL, useNavigateToGameLaunch } from '../../../../hooks';
import type { GameModeUnion } from '../../../../types';

export const useGetInHouseJpGameLaunchHandler = ({
  isLaunchFromGamePage = false
}: { isLaunchFromGamePage?: boolean } = {}) => {
  const getGameURL = useGetGameURL();
  const navigateToGameLaunch = useNavigateToGameLaunch();
  const { games: gamesRoute } = useGeneralRoutes();
  const { pathname } = useLocation();
  const { isPassportVerifiedByRisk }: { isPassportVerifiedByRisk: boolean } =
    useStatuses();

  const { service } = useRouteParams(`/:service/*`);
  const { playMode }: { playMode: GameModeUnion } = useSearchParams();

  const launchGame = useCallback(
    (mode: GameModeUnion, gameId: string, providerId: string) => {
      const launchURL = getGameURL({
        gameCode: gameId,
        gameProvider: providerId,
        playMode: mode,
        serviceURL: gamesRoute,
        type: 'launch',
        backTo: `${pathname}${playMode ? `?playMode=${playMode}` : ''}`
      });

      const querySymbol = launchURL.split('?')[1] ? '&' : '?';
      const launchURLWithParameter = `${launchURL}${querySymbol}launchInfo=${LAUNCHED_FROM_INHOUSE_JACKPOT}`;

      navigateToGameLaunch(launchURLWithParameter);
    },
    [getGameURL, gamesRoute, pathname, playMode, navigateToGameLaunch]
  );

  const onLaunchGame = ({
    gameId,
    providerId,
    isGameDemoAvailable
  }: {
    gameId: string;
    providerId: string;
    isGameDemoAvailable: boolean;
  }) => {
    logAction(LOG_ACTIONS.CLICK_GAME_NAME_ON_INHOUSE_JACKPOT, {
      pageRoot: service,
      pageType: isLaunchFromGamePage ? 'gamePage' : 'lobby'
    });

    if (isPassportVerifiedByRisk || !isGameDemoAvailable) {
      launchGame(REAL_MODE, gameId, providerId);
    } else {
      launchGame(DEMO_MODE, gameId, providerId);
    }
  };

  return onLaunchGame;
};
