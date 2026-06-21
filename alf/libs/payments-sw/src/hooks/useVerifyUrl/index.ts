import { useCallback } from 'react';
import { DOCUMENT_STATUSES, useVerifyDocuments } from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';

export const useVerifyUrl = () => {
  const isDefaultRegisteredUser = useUserStore('isDefaultRegisteredUser');
  const {
    verificationDocuments,
    profileDocuments,
    profilePage,
    loadDocumentsSuccess
  } = useGeneralRoutes();
  const {
    verified = false,
    status = '',
    isEmptyDocument,
    isDocumentsUpload
  } = useVerifyDocuments();

  return useCallback(
    (successUrl = ''): string => {
      if (verified) {
        return successUrl;
      }

      if (isDefaultRegisteredUser) {
        return profilePage;
      }

      if (
        !isEmptyDocument &&
        (status === DOCUMENT_STATUSES.PENDING ||
          status === DOCUMENT_STATUSES.ADDITIONAL_INFORMATION)
      ) {
        return profileDocuments;
      }

      if (isDocumentsUpload) {
        return loadDocumentsSuccess;
      }

      return verificationDocuments;
    },
    [
      verified,
      isDefaultRegisteredUser,
      isEmptyDocument,
      status,
      isDocumentsUpload,
      verificationDocuments,
      profilePage,
      profileDocuments,
      loadDocumentsSuccess
    ]
  );
};
