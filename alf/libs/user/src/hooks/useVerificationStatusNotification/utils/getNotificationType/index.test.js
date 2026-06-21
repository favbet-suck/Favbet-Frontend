import { NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { getNotificationType } from './index';

describe('libs/user/useVerificationStatusNotification/getNotificationType', () => {
  it('should return VERIFIED_USER', () => {
    const data = {
      accountStatuses: { isPassportVerifiedByRisk: true }
    };
    const result = getNotificationType(data);

    expect(result).toBe(NOTIFICATION_TYPES.VERIFIED_USER);
  });

  it('should return ADDITIONAL_INFORMATION_UPLOAD_VERIFICATION', () => {
    const data = {
      accountStatuses: { isAdditionalInformationRequired: true },
      uploadAdditionalInfoDocTypes: ['random-item']
    };
    const result = getNotificationType(data);

    expect(result).toBe(
      NOTIFICATION_TYPES.ADDITIONAL_INFORMATION_UPLOAD_VERIFICATION
    );
  });

  it('should return ADDITIONAL_INFORMATION_OTHER_VERIFICATION', () => {
    const data = {
      accountStatuses: { isAdditionalInformationRequired: true },
      uploadAdditionalInfoDocTypes: []
    };
    const result = getNotificationType(data);

    expect(result).toBe(
      NOTIFICATION_TYPES.ADDITIONAL_INFORMATION_OTHER_VERIFICATION
    );
  });

  it('should return PASSPORT_VERIFICATION', () => {
    const data = {
      accountStatuses: { isPassportInVerification: true }
    };
    const result = getNotificationType(data);

    expect(result).toBe(NOTIFICATION_TYPES.PASSPORT_VERIFICATION);
  });

  it('should return NOT_VERIFIED_USER', () => {
    const data = {
      accountStatuses: { isNotVerified: true }
    };
    const result = getNotificationType(data);

    expect(result).toBe(NOTIFICATION_TYPES.NOT_VERIFIED_USER);
  });

  it('should return REPEATED_VERIFICATION_REQUIRED if repeatedVerificationRequired === true and isPassportVerifiedByRisk === true and isAdditionalInformationRequired === false and isPassportInVerification === false', () => {
    const data = {
      accountStatuses: {
        repeatedVerificationRequired: true,
        isPassportVerifiedByRisk: true,
        isAdditionalInformationRequired: false,
        isPassportInVerification: false
      }
    };
    const result = getNotificationType(data);

    expect(result).toBe(NOTIFICATION_TYPES.REPEATED_VERIFICATION_REQUIRED);
  });

  it('should return ADDITIONAL_INFO_REQUESTED', () => {
    const data = {
      accountStatuses: { isAdditionalInfoRequested: true }
    };
    const result = getNotificationType(data);

    expect(result).toBe(NOTIFICATION_TYPES.ADDITIONAL_INFO_REQUESTED);
  });
});
