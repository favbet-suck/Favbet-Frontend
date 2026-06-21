import { IS_TELEGRAM } from '@namespace/telegram-app';
import { useAccountStatuses, useUserOptions } from '@namespace/user/src/store';
import { DOCUMENT_STATUSES } from '../constants';

export const useStatuses = ({
  isOtherSensitive = false,
  isRepeatedSensitive = false
} = {}) => {
  const { uploadAdditionalInfoDocTypes } = useUserOptions([
    'uploadAdditionalInfoDocTypes'
  ]);
  const accountStatuses = useAccountStatuses();
  const {
    isPassportInVerification,
    isAdditionalInformationRequired,
    isPassportVerifiedByRisk,
    repeatedVerificationRequired
  } = accountStatuses;
  const isNotVerified =
    !isPassportInVerification &&
    !isAdditionalInformationRequired &&
    !isPassportVerifiedByRisk &&
    !IS_TELEGRAM;

  const documentStatusFormatStatus = (() => {
    if (isRepeatedSensitive && repeatedVerificationRequired) {
      return DOCUMENT_STATUSES.REPEATED_VERIFICATION_REQUIRED;
    }
    if (isNotVerified) {
      return DOCUMENT_STATUSES.NOT_VERIFIED;
    }
    if (isPassportVerifiedByRisk) {
      return DOCUMENT_STATUSES.VERIFIED;
    }
    if (isPassportInVerification) {
      return DOCUMENT_STATUSES.PENDING;
    }
    if (isAdditionalInformationRequired) {
      if (isOtherSensitive) {
        return uploadAdditionalInfoDocTypes?.length
          ? DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER
          : DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER;
      }
      return DOCUMENT_STATUSES.ADDITIONAL_INFORMATION;
    }

    throw new Error('unhandled type');
  })();

  return {
    ...accountStatuses,
    isNotVerified,
    documentStatusFormatStatus
  };
};
