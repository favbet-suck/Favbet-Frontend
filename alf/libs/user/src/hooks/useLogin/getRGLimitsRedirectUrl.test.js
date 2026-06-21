import { getRGLimitsRedirectUrl } from './getRGLimitsRedirectUrl';

describe('getRGLimitsRedirectUrl', () => {
  const mandatoryLimit = '/mantadory-limit';
  const profileDocuments = '/profile';
  const deposit = '/deposit';
  const nextPageCached = { current: '/home' };

  it('should return profileDocuments if isNeedSetupLimits is true and user is not verified', () => {
    const result = getRGLimitsRedirectUrl({
      isAdditionalInformationRequired: false,
      isMandatoryLimitPageRequiresUserVerification: true,
      isNeedSetupLimits: true,
      isPassportInVerification: false,
      isPassportVerifiedByRisk: false,
      mandatoryLimit,
      nextPageCached,
      profileDocuments,
      deposit
    });

    expect(result).toEqual(profileDocuments);
  });

  it('should return mandatoryLimit if isNeedSetupLimits is true and user verification is not required', () => {
    const result = getRGLimitsRedirectUrl({
      isAdditionalInformationRequired: false,
      isMandatoryLimitPageRequiresUserVerification: false,
      isNeedSetupLimits: true,
      isPassportInVerification: false,
      isPassportVerifiedByRisk: false,
      mandatoryLimit,
      nextPageCached,
      profileDocuments,
      deposit
    });

    expect(result).toEqual(mandatoryLimit);
  });

  it('should return nextPageCached.current if isNeedSetupLimits is false', () => {
    const result = getRGLimitsRedirectUrl({
      isAdditionalInformationRequired: false,
      isMandatoryLimitPageRequiresUserVerification: false,
      isNeedSetupLimits: false,
      isPassportInVerification: false,
      isPassportVerifiedByRisk: false,
      mandatoryLimit,
      nextPageCached,
      profileDocuments,
      deposit
    });

    expect(result).toEqual(nextPageCached.current);
  });

  it('should return mandatoryLimit if user is verified and verification is required', () => {
    const result = getRGLimitsRedirectUrl({
      isAdditionalInformationRequired: true,
      isMandatoryLimitPageRequiresUserVerification: true,
      isNeedSetupLimits: true,
      isPassportInVerification: true,
      isPassportVerifiedByRisk: true,
      mandatoryLimit,
      nextPageCached,
      profileDocuments,
      deposit
    });

    expect(result).toEqual(mandatoryLimit);
  });

  it('should return deposit if isNeedSetupLimits is true and nextPageCached.current is deposit', () => {
    const result = getRGLimitsRedirectUrl({
      isAdditionalInformationRequired: false,
      isMandatoryLimitPageRequiresUserVerification: true,
      isNeedSetupLimits: true,
      isPassportInVerification: false,
      isPassportVerifiedByRisk: false,
      mandatoryLimit,
      nextPageCached: { current: deposit },
      profileDocuments,
      deposit
    });

    expect(result).toEqual(deposit);
  });
});
