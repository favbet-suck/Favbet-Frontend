import { isNotificationRequired } from './isNotificationRequired';

describe('isNotificationRequired', () => {
  it('should return false when isNeedSetupLimits is false', () => {
    const result = isNotificationRequired({
      isVerificationRequired: true,
      isNeedSetupLimits: false,
      isPassportVerifiedByRisk: true,
      isAdditionalInformationRequired: true,
      isPassportInVerification: true
    });

    expect(result).toEqual(false);
  });

  it('should return false when isVerificationRequired is true and none of the other conditions are met', () => {
    const result = isNotificationRequired({
      isVerificationRequired: true,
      isNeedSetupLimits: true,
      isPassportVerifiedByRisk: false,
      isAdditionalInformationRequired: false,
      isPassportInVerification: false
    });

    expect(result).toEqual(false);
  });

  it('should return true when isVerificationRequired is false and isNeedSetupLimits is true', () => {
    const result = isNotificationRequired({
      isVerificationRequired: false,
      isNeedSetupLimits: true,
      isPassportVerifiedByRisk: false,
      isAdditionalInformationRequired: false,
      isPassportInVerification: false
    });

    expect(result).toEqual(true);
  });

  it('should return false when isVerificationRequired is false and isNeedSetupLimits is false', () => {
    const result = isNotificationRequired({
      isVerificationRequired: false,
      isNeedSetupLimits: false,
      isPassportVerifiedByRisk: true,
      isAdditionalInformationRequired: true,
      isPassportInVerification: true
    });

    expect(result).toEqual(false);
  });
});
