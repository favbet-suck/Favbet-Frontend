export const getRGLimitsRedirectUrl = ({
  isAdditionalInformationRequired,
  isMandatoryLimitPageRequiresUserVerification,
  isNeedSetupLimits,
  isPassportInVerification,
  isPassportVerifiedByRisk,
  mandatoryLimit,
  nextPageCached,
  profileDocuments,
  deposit
}) => {
  if (isNeedSetupLimits) {
    if (nextPageCached.current === deposit) {
      return deposit;
    }

    const isVerifiedUser =
      isPassportInVerification ||
      isPassportVerifiedByRisk ||
      isAdditionalInformationRequired;

    const redirectUrl =
      isMandatoryLimitPageRequiresUserVerification && !isVerifiedUser
        ? profileDocuments
        : mandatoryLimit;

    return redirectUrl;
  }

  return nextPageCached.current;
};
