import { useCallback } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { useHistory } from '@namespace/router';
import { OnRedirectAfterLoginFunctionType } from './types';

export const useRedirectAfterLogin = () => {
  const { login } = useGeneralRoutes();
  const { push, replace } = useHistory();

  const navigateToLoginWithRedirectUrl =
    useCallback<OnRedirectAfterLoginFunctionType>(
      (serviceUrl, { isReplace = false } = {}) => {
        const navigate = isReplace ? replace : push;
        const launchLoginLink = `${login}?${REDIRECT_PARAM}${serviceUrl}`;

        navigate(launchLoginLink);
      },
      [login, push, replace]
    );

  return { navigateToLoginWithRedirectUrl };
};
