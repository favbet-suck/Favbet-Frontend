import { NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { isRepeatedVerificationRequired } from '../../../../utils';

export const getNotificationType = ({
  accountStatuses,
  uploadAdditionalInfoDocTypes = []
}) => {
  if (isRepeatedVerificationRequired(accountStatuses)) {
    return NOTIFICATION_TYPES.REPEATED_VERIFICATION_REQUIRED;
  }

  if (accountStatuses.isAdditionalInfoRequested) {
    return NOTIFICATION_TYPES.ADDITIONAL_INFO_REQUESTED;
  }

  if (accountStatuses.isPassportVerifiedByRisk) {
    return NOTIFICATION_TYPES.VERIFIED_USER;
  }

  if (accountStatuses.isAdditionalInformationRequired) {
    return uploadAdditionalInfoDocTypes.length
      ? NOTIFICATION_TYPES.ADDITIONAL_INFORMATION_UPLOAD_VERIFICATION
      : NOTIFICATION_TYPES.ADDITIONAL_INFORMATION_OTHER_VERIFICATION;
  }

  if (accountStatuses.isPassportInVerification) {
    return NOTIFICATION_TYPES.PASSPORT_VERIFICATION;
  }

  if (accountStatuses.isNotVerified) {
    return NOTIFICATION_TYPES.NOT_VERIFIED_USER;
  }

  return null;
};
