import { useCallback } from 'react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import {
  addSlashToPathEnd,
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS
} from '@namespace/helpers';

/**
 * Custom hook that dynamically replaces authentication routes based on the user's previous login state.
 *
 * @returns {(initialRoute: string) => string} A function that takes an initial route and returns an updated route.
 */
export const useDynamicAuthRouterReplacer = () => {
  const { login, register } = useGeneralRoutes();
  const { allowDynamicAuthRouteReplace } = useOtherSettings();

  return useCallback(
    (route: string) => {
      const isUserWasLoggedIn = getLocalStorageValue(
        LOCAL_STORAGE_KEYS.USER_PREVIOUSLY_WAS_LOGGED_IN_MARKER
      );
      const initialRoute = addSlashToPathEnd(route);

      if (allowDynamicAuthRouteReplace) {
        const registerRoute = addSlashToPathEnd(register);
        const loginRoute = addSlashToPathEnd(login);

        if (isUserWasLoggedIn && initialRoute === registerRoute) {
          return loginRoute;
        }
        if (!isUserWasLoggedIn && initialRoute === loginRoute) {
          return registerRoute;
        }
      }

      return initialRoute;
    },
    [allowDynamicAuthRouteReplace, login, register]
  );
};
