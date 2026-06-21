import { Fragment } from 'react';
import { RESTRICTED_ACCESS_COMPONENTS } from '../../../constants';
import {
  AdditionalDocumentRequiredNotOtherContent,
  AdditionalDocumentRequiredOtherContent,
  BonusHunterContent,
  NotVerifiedContent,
  PassportInVerificationContent
} from '../components';

export const useCreateContentData = (type: string) => {
  const contentMap = {
    [RESTRICTED_ACCESS_COMPONENTS.NOT_VERIFIED]: NotVerifiedContent,
    [RESTRICTED_ACCESS_COMPONENTS.PASSPORT_IN_VERIFICATION]:
      PassportInVerificationContent,
    [RESTRICTED_ACCESS_COMPONENTS.ADDITIONAL_DOCUMENT_REQUIRED_OTHER]:
      AdditionalDocumentRequiredOtherContent,
    [RESTRICTED_ACCESS_COMPONENTS.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER]:
      AdditionalDocumentRequiredNotOtherContent,
    [RESTRICTED_ACCESS_COMPONENTS.BONUS_HUNTER]: BonusHunterContent
  };

  return contentMap[type] || Fragment;
};
