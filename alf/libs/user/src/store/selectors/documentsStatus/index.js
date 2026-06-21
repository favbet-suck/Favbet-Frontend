import { isEmpty } from 'lodash-es';
import { path, prop, propEq, propOr } from 'ramda';
import { createSelector } from 'reselect';
import { shallow } from 'zustand/shallow';
import {
  DOCUMENT_STATUSES,
  DOCUMENT_TYPES
} from '@namespace/account/src/constants';
import { useUserSelector } from '../../store';

const isIdCard = propEq(DOCUMENT_TYPES.IDCARD, 'documentTypeId');

export const selectDocumentsStatus = () =>
  createSelector(
    propOr([], 'documents'),
    path(['accountStatuses', 'isDocumentsUpload']),
    prop('isDefaultRegisteredUser'),
    prop('countryId'),
    (documents, isDocumentsUpload, isDefaultRegisteredUser, countryId) => {
      const [document = {}] = documents;
      const { verified = false, status = '' } = document;

      const isIdCardVerified =
        documents.find(isIdCard)?.status === DOCUMENT_STATUSES.VERIFIED;

      return {
        verified,
        status,
        isEmptyDocument: isEmpty(document),
        isIdCardVerified,
        isDocumentsUpload,
        document,
        isDefaultRegisteredUser,
        countryId
      };
    }
  );

// TODO merge with 'useVerifyDocuments' from account lib - it's the same
export const useDocumentsStatus = () =>
  useUserSelector(selectDocumentsStatus, [], shallow);
