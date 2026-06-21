import { useGeneralRoutes } from '@namespace/cms';
import { useDynamicAuthRouterReplacer, useNavigate } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { wheelActions } from '../store';

const { SET_WHEEL_STATE } = wheelActions;

export const useOpenModalWithRedirect = () => {
  const { login } = useGeneralRoutes();
  const navigate = useNavigate();

  const adjustDynamicAuthRoute = useDynamicAuthRouterReplacer();

  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();

  const onClickWheel = () => {
    if (userInfoLoaded && !isLoggedIn) {
      navigate(adjustDynamicAuthRoute(login));

      return;
    }

    SET_WHEEL_STATE(true);
  };

  return { onClickWheel };
};
