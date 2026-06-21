export const isRepeatedVerificationRequired = (accountStatuses) =>
  accountStatuses.repeatedVerificationRequired &&
  accountStatuses.isPassportVerifiedByRisk &&
  !accountStatuses.isAdditionalInformationRequired &&
  !accountStatuses.isPassportInVerification;
