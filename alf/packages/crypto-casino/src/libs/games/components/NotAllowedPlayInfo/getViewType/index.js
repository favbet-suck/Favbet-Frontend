import {
  UNAVAILABLE_VIEW_TYPES,
  UPLOAD_ADDITIONAL_INFO_DOC_TYPES
} from '../../../constants';

export const getViewType = ({
  isPassportVerifiedByRisk,
  isPassportInVerification,
  additionalInformationRequired,
  isAddictedUser,
  userOptions = {}
}) => {
  const isObjectWithKey = UPLOAD_ADDITIONAL_INFO_DOC_TYPES in userOptions;

  if (isAddictedUser) {
    return UNAVAILABLE_VIEW_TYPES.LUDOMAN;
  }
  if (
    !isPassportVerifiedByRisk &&
    !isPassportInVerification &&
    !additionalInformationRequired
  ) {
    return UNAVAILABLE_VIEW_TYPES.NOT_VERIFIED;
  }
  if (isPassportInVerification) {
    return UNAVAILABLE_VIEW_TYPES.PASSPORT_IN_VERIFICATION;
  }
  if (additionalInformationRequired && !isObjectWithKey) {
    return UNAVAILABLE_VIEW_TYPES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER;
  }
  if (additionalInformationRequired && isObjectWithKey) {
    return UNAVAILABLE_VIEW_TYPES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER;
  }

  return 'Unknown status';
};
