import {
  UNAVAILABLE_VIEW_TYPES,
  UPLOAD_ADDITIONAL_INFO_DOC_TYPES
} from '../../../constants';

type GetViewTypeProps = {
  isPassportVerifiedByRisk: boolean;
  isPassportInVerification: boolean;
  isAdditionalInformationRequired: boolean;
  isAddictedUser: boolean;
  userOptions?: Record<string, unknown>;
};

type UnavailableViewType =
  | typeof UNAVAILABLE_VIEW_TYPES.LUDOMAN
  | typeof UNAVAILABLE_VIEW_TYPES.NOT_VERIFIED
  | typeof UNAVAILABLE_VIEW_TYPES.PASSPORT_IN_VERIFICATION
  | typeof UNAVAILABLE_VIEW_TYPES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER
  | typeof UNAVAILABLE_VIEW_TYPES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER
  | 'Unknown status';

export const getViewType = ({
  isPassportVerifiedByRisk,
  isPassportInVerification,
  isAdditionalInformationRequired,
  isAddictedUser,
  userOptions = {}
}: GetViewTypeProps): UnavailableViewType => {
  const isObjectWithKey = UPLOAD_ADDITIONAL_INFO_DOC_TYPES in userOptions;

  if (isAddictedUser) {
    return UNAVAILABLE_VIEW_TYPES.LUDOMAN;
  }
  if (
    !isPassportInVerification &&
    !isAdditionalInformationRequired &&
    !isPassportVerifiedByRisk
  ) {
    return UNAVAILABLE_VIEW_TYPES.NOT_VERIFIED;
  }
  if (isPassportInVerification) {
    return UNAVAILABLE_VIEW_TYPES.PASSPORT_IN_VERIFICATION;
  }
  if (isAdditionalInformationRequired && !isObjectWithKey) {
    return UNAVAILABLE_VIEW_TYPES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER;
  }
  if (isAdditionalInformationRequired && isObjectWithKey) {
    return UNAVAILABLE_VIEW_TYPES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER;
  }

  return 'Unknown status';
};
