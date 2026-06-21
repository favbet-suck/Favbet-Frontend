import { useCallback } from 'react';
import { matchPath } from 'react-router';
import { useAmplitudeSettings } from '@namespace/cms/src/hooks/useAmplitudeSettings';
import { useGeneralRoutes } from '@namespace/cms/src/storeSettings';
import { useIsLoggedIn } from '@namespace/user/src/store/selectors/isLoggedIn';
import { useUserStore } from '@namespace/user/src/store/store';
import { AdditionalRoutes, LogAmplitudeParams } from './types';
import useGetAmplitude from './useGetAmplitude';

export const useLogAmplitude = (): ((
  params: LogAmplitudeParams
) => Promise<null | void | unknown>) => {
  const isLoggedIn = useIsLoggedIn();
  const userId = useUserStore('id');
  const amplitudeSettings = useAmplitudeSettings();
  const { web } = amplitudeSettings;
  const { whitelist } = web ?? {};
  const { amplitude } = useGetAmplitude();
  const {
    preMatchLobby,
    liveSport,
    games,
    casinoLive,
    instantGames,
    navLobby,
    promotion,
    tournament,
    pinnacle,
    fantasyFootball,
    twainSport
  } = useGeneralRoutes();
  const generalRoutes = {
    prematch: preMatchLobby,
    casino: games,
    'live-casino': casinoLive,
    lobby: navLobby,
    'instant-games': instantGames,
    'live-sport': liveSport,
    promotions: promotion,
    tournaments: tournament,
    'twain-sport': twainSport,
    'fantasy-football': fantasyFootball,
    pinnacle
  };

  const findMatchingRoute = (
    path: string,
    additionalRoutes: AdditionalRoutes = {}
  ): string | null => {
    const routes = Object.entries({ ...generalRoutes, ...additionalRoutes });

    for (const [key, routePaths] of routes) {
      const pathsArray = Array.isArray(routePaths) ? routePaths : [routePaths];

      for (const routePath of pathsArray) {
        const formattedRoutePath = `${routePath?.split('/')[1]}/`;

        if (formattedRoutePath === '/') {
          if (path === '/') {
            return key;
          }
        } else if (matchPath({ path: formattedRoutePath, end: false }, path)) {
          return key;
        }
      }
    }

    return null;
  };

  return useCallback(
    async ({
      actionName,
      attributes: attr = {},
      isMatchPath,
      isMatchSection,
      additionalRoutes
    }: LogAmplitudeParams): Promise<null | void | unknown> => {
      const isValidAction = whitelist?.some((action) => {
        const isActionForGuest = action?.guest === true;
        const isActionWhitelisted = action?.event === actionName;
        return isLoggedIn
          ? isActionWhitelisted
          : isActionForGuest && isActionWhitelisted;
      });

      if (!amplitude || !isValidAction) {
        return Promise.resolve(null);
      }

      const pathParts = window.location.pathname
        .split('/')
        .filter((part) => part?.length);
      const formattedPathname =
        pathParts?.length >= 2 ? `/${pathParts[1]}` : '/';
      const matchingRoute =
        isMatchPath && findMatchingRoute(formattedPathname, additionalRoutes);
      const matchingSection =
        isMatchSection && findMatchingRoute(attr?.section_open as string);
      const attributes = attr;

      if (matchingRoute) {
        attributes.section_name = matchingRoute;
      }

      if (isMatchSection) {
        if (matchingSection) {
          attributes.section_open = matchingSection;
        } else {
          return Promise.resolve(null); // don't send action if section not matching
        }
      }

      if (userId) {
        amplitude.setUserId(String(userId)); // Set userId every time for case with incognito mode
      }

      return amplitude.track(actionName, attributes).promise;
    },
    [isLoggedIn, whitelist, amplitude]
  );
};
