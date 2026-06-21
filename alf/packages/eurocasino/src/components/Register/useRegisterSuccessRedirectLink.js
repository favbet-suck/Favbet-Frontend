import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';

// because we (already) have 3 flows after registration,omg!
// TODO: need to figure out how to make switching between flows more flexible and understandable

export const useRegisterSuccessRedirectLink = () => {
  const otherSettings = useOtherSettings();
  const { profilePage, registerSuccess, bonusSelection } = useGeneralRoutes();
  const {
    isDepositFreeRegistrationFlow = false,
    showBonusesPopupAfterRegistration = false
  } = otherSettings;

  if (showBonusesPopupAfterRegistration) {
    return bonusSelection;
  }

  if (isDepositFreeRegistrationFlow) {
    return registerSuccess;
  }

  return profilePage;
};
