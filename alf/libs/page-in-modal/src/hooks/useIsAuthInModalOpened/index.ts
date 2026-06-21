import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { MODAL_QUERY_PARAMETER_NAME, POPUP_TYPES } from '@namespace/helpers';
import { useURLParams } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';

export const useIsAuthInModalOpened = (
  additionalRoutes?: string[]
): boolean => {
  const { isDesktop } = useDeviceStore();
  const isLoggedIn = useIsLoggedIn();
  const { login, register } = useGeneralRoutes();
  const params = useURLParams();

  const defaultRoutes = [login, register];

  const allRoutesToCheck = additionalRoutes
    ? [...defaultRoutes, ...additionalRoutes]
    : defaultRoutes;

  return (
    allRoutesToCheck.some((route) =>
      params[MODAL_QUERY_PARAMETER_NAME]?.startsWith(route)
    ) ||
    (params.popup?.includes(POPUP_TYPES.PROFILE_MENU) &&
      !isDesktop &&
      !isLoggedIn) ||
    false
  );
};
