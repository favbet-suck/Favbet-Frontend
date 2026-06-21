import { isRepeatedVerificationRequired } from './index';

describe('isRepeatedVerificationRequired', () => {
  it('returns true when all conditions are met', () => {
    const accountStatuses = {
      repeatedVerificationRequired: true,
      isPassportVerifiedByRisk: true,
      isAdditionalInformationRequired: false,
      isPassportInVerification: false
    };

    const result = isRepeatedVerificationRequired(accountStatuses);

    expect(result).toEqual(true);
  });

  it('returns false when repeatedVerificationRequired is false', () => {
    const accountStatuses = {
      repeatedVerificationRequired: false,
      isPassportVerifiedByRisk: true,
      isAdditionalInformationRequired: false,
      isPassportInVerification: false
    };

    const result = isRepeatedVerificationRequired(accountStatuses);

    expect(result).toEqual(false);
  });

  it('returns false when isPassportVerifiedByRisk is false', () => {
    const accountStatuses = {
      repeatedVerificationRequired: true,
      isPassportVerifiedByRisk: false,
      isAdditionalInformationRequired: false,
      isPassportInVerification: false
    };

    const result = isRepeatedVerificationRequired(accountStatuses);

    expect(result).toEqual(false);
  });

  it('returns false when isAdditionalInformationRequired is true', () => {
    const accountStatuses = {
      repeatedVerificationRequired: true,
      isPassportVerifiedByRisk: true,
      isAdditionalInformationRequired: true,
      isPassportInVerification: false
    };

    const result = isRepeatedVerificationRequired(accountStatuses);

    expect(result).toEqual(false);
  });

  it('returns false when isPassportInVerification is true', () => {
    const accountStatuses = {
      repeatedVerificationRequired: true,
      isPassportVerifiedByRisk: true,
      isAdditionalInformationRequired: false,
      isPassportInVerification: true
    };

    const result = isRepeatedVerificationRequired(accountStatuses);

    expect(result).toEqual(false);
  });

  it('returns false when all conditions are false', () => {
    const accountStatuses = {
      repeatedVerificationRequired: false,
      isPassportVerifiedByRisk: false,
      isAdditionalInformationRequired: true,
      isPassportInVerification: true
    };

    const result = isRepeatedVerificationRequired(accountStatuses);

    expect(result).toEqual(false);
  });
});
