import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';

// because we (already) have 3 flows after registration,omg!
// TODO: need to figure out how to make switching between flows more flexible and understandable

export const useRegisterSuccessRedirectLink = () => {
  const otherSettings = useOtherSettings();
  const { mandatoryLimit, profilePage, registerSuccess, bonusSelection } =
    useGeneralRoutes();
  const {
    isNeedSetupDepositLimitCheck = false,
    isVerificationBeforeLimitFlow = false,
    isDepositFreeRegistrationFlow = false,
    showBonusesPopupAfterRegistration = false
  } = otherSettings;

  if (showBonusesPopupAfterRegistration && isVerificationBeforeLimitFlow) {
    return bonusSelection;
  }

  if (isNeedSetupDepositLimitCheck) {
    return mandatoryLimit;
  }

  if (isDepositFreeRegistrationFlow) {
    return registerSuccess;
  }

  return profilePage;
};
