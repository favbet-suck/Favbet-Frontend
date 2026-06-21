import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';

export const useRegisterSuccessRedirectLink = () => {
  const { registration } = useOtherSettings();
  const { profilePage, deposit, promoBonusLink } = useGeneralRoutes();

  const { navigateBalanceOnCompletion, isEnablePromoBonusLink } =
    registration ?? {};

  if (isEnablePromoBonusLink) {
    return promoBonusLink;
  }

  return navigateBalanceOnCompletion ? deposit : profilePage;
};
