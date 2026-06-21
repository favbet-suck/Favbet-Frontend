import { useCallback } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { VsGameType } from '../../types';

export const useGetVsGameUrl = () => {
  const { login, virtualSportsFrame, virtualSports } = useGeneralRoutes();
  const isLoggedIn = useIsLoggedIn();

  return useCallback(
    (game: VsGameType) => {
      const { gameCode, provider: gameProvider } = game;
      const launchLoginLink = `${login}?${REDIRECT_PARAM}${virtualSportsFrame}/${gameProvider}/${gameCode}`;
      const launchLink = `${virtualSportsFrame}/${game.provider}/${gameCode}`;

      if (isLoggedIn && launchLink) {
        return launchLink;
      }

      if (!isLoggedIn && launchLoginLink) {
        return launchLoginLink;
      }

      return virtualSports;
    },
    [login, virtualSportsFrame, isLoggedIn, virtualSports]
  );
};
