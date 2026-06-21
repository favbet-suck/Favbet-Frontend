import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import {
  useAccountStatuses,
  useMainDocument,
  useUserStore
} from '@namespace/user/src/store';
import type { Document } from '@namespace/user/src/store/types';
import { DOCUMENT_STATUSES, DOCUMENT_TYPES } from '../constants';

const isIdCard = (i: Document) =>
  (i as Document & { documentTypeId?: number }).documentTypeId ===
  DOCUMENT_TYPES.IDCARD;

// TODO merge with 'useDocumentsStatus' from user lib - it's the same
export const useVerifyDocuments = () => {
  const { documents, isDefaultRegisteredUser } = useUserStore([
    'documents',
    'isDefaultRegisteredUser'
  ]);
  const { isDocumentsUpload } = useAccountStatuses();
  const document = useMainDocument();
  const { verified = false, status = '' } = document;

  const isIdCardVerified = useMemo(
    () => documents?.find(isIdCard)?.status === DOCUMENT_STATUSES.VERIFIED,
    [documents]
  );

  return {
    verified,
    status,
    isEmptyDocument: isEmpty(document),
    isIdCardVerified,
    isDocumentsUpload,
    document,
    isDefaultRegisteredUser
  };
};
