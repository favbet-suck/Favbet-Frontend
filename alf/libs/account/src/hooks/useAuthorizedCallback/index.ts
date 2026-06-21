import { useGeneralRoutes } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { useDynamicAuthRouterReplacer, useNavigate } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';

export const useAuthorizedCallback = (
  callback?: () => void,
  redirectTo?: string
) => {
  const { login } = useGeneralRoutes();
  const navigate = useNavigate();

  const adjustDynamicAuthRoute = useDynamicAuthRouterReplacer();

  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();

  const onClick = () => {
    if (userInfoLoaded && !isLoggedIn) {
      navigate(
        `${adjustDynamicAuthRoute(login)}${redirectTo ? `?${REDIRECT_PARAM}${encodeURIComponent(redirectTo)}` : ''}`
      );

      return;
    }

    callback?.();
  };

  return onClick;
};
