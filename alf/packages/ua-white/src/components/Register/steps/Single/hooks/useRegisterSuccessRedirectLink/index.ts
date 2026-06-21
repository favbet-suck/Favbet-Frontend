import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';

export const useRegisterSuccessRedirectLink = () => {
  const { registration } = useOtherSettings();
  const { profilePage, deposit } = useGeneralRoutes();

  const { navigateBalanceOnCompletion } = registration ?? {};

  return navigateBalanceOnCompletion ? deposit : profilePage;
};
