import { useCallback, useMemo } from 'react';
import { find, isEmpty } from 'lodash-es';
import { AText, Box, InfoMessage } from '@alf/uikit';
import {
  AdditionalDocumentsForm,
  DOCUMENT_STATUSES,
  DOCUMENT_TYPES,
  DocumentStatusBar,
  DocumentStatusInformation,
  makeDataForApi
} from '@namespace/account';
import { useReferenceState, useReferenceStore } from '@namespace/common';
import { FormBuilder, useFormMethods } from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useSaveDocuments } from '@namespace/user';
import {
  useAccountStatuses,
  userActions,
  useUserOptions,
  useUserStore
} from '@namespace/user/src/store';
import VerificationActions from './components/VerificationActions';
import useFormFields from './hooks/useFormFields';
import mapCountries from './utils/mapCountries';

import styles from './index.module.css';

const { FETCH_USER_DATA, SET_DOCUMENTS } = userActions;

const VALID_DOCUMENT_TYPES = [DOCUMENT_TYPES.PASSPORT, DOCUMENT_TYPES.IDCARD];

const ProfileDocumentsForm = ({
  isDisabled,
  document = {},
  config = {},
  onSuccess,
  defaultCitizenshipCountry = '',
  hideButton,
  disabledCitizenship
}) => {
  useReferenceState();
  const { t, f } = useI18n();
  const { minDateOffset, maxDateOffset, documentDateValidationMap } = config;

  const documentTypeOptions = useMemo(
    () => [
      {
        name: t('personalOffice.documents.documentTypePassport'),
        value: DOCUMENT_TYPES.PASSPORT
      },
      {
        name: t('personalOffice.documents.documentTypeIDCard'),
        value: DOCUMENT_TYPES.IDCARD
      }
    ],
    [t]
  );

  const countries = useReferenceStore('countries');
  const {
    countryId,
    isDefaultRegisteredUser = false,
    pin
  } = useUserStore(['countryId', 'isDefaultRegisteredUser', 'pin']);
  const { isDocumentsUpload } = useAccountStatuses();
  const { uploadAdditionalInfoDocTypes } = useUserOptions([
    'uploadAdditionalInfoDocTypes'
  ]);

  const isEmptyDocument = isEmpty(document);

  const {
    documentNumber,
    documentPlace,
    documentPlaceDate,
    documentTypeId,
    citizenship,
    status
  } = document;

  const citizenshipCountries = useMemo(
    () => countries.map(mapCountries),
    [countries]
  );

  const defaultValues = {
    documentNumber,
    documentPlace,
    documentPlaceDate: documentPlaceDate || '',
    documentTypeId: find(documentTypeOptions, ['value', documentTypeId || 1])
      ?.value,
    citizenship: citizenship || countryId || defaultCitizenshipCountry,
    status: DOCUMENT_STATUSES.NOT_VERIFIED,
    verified: false,
    pin
  };

  const { errorNotification, successNotification } = useNotifications();
  const { setExec, setDocumentsData, isFetching } = useSaveDocuments(
    undefined,
    (data) => {
      SET_DOCUMENTS([{ ...defaultValues, ...data }]);
      FETCH_USER_DATA();
      successNotification(t('personalOffice.documents.successMessage'));
    },
    ({ errorCode = 'accounting_error_6' }) => {
      errorNotification(t(`accountingMessages.${errorCode}`));
    }
  );
  const formMethods = useFormMethods({ defaultValues });

  const componentsList = useFormFields({
    formMethods,
    countries,
    disabledCitizenship,
    isDisabled,
    documentTypeOptions,
    config
  });

  const handleSubmit = useCallback(
    async (fieldsData) => {
      setExec(true);

      if (isDisabled && onSuccess) {
        await onSuccess();
        return;
      }

      setDocumentsData(makeDataForApi({ f, ...fieldsData }));
      setExec(true);
    },
    [f, setExec, onSuccess, isDisabled, setDocumentsData]
  );

  const handleUploadFiles = useCallback(() => {
    onSuccess && onSuccess();
  }, [onSuccess]);

  if (!citizenshipCountries.length) {
    return null;
  }

  const showVerificationActions =
    status === DOCUMENT_STATUSES.NOT_VERIFIED || !status;

  const disableVerificationActions =
    !VALID_DOCUMENT_TYPES.includes(documentTypeId) ||
    isDefaultRegisteredUser ||
    isDocumentsUpload;

  return (
    <>
      {(status === DOCUMENT_STATUSES.NOT_VERIFIED || isEmptyDocument) && (
        <InfoMessage icon="info" className={styles.info}>
          <AText className={styles.infoText} size="s" color="po_txt_color_3">
            {t('personalOffice.documents.info.text_1')}
            <b>{t('personalOffice.documents.info.text_2_1')}</b>
            {t('personalOffice.documents.info.text_2_2')}
          </AText>
        </InfoMessage>
      )}
      <Box direction="column" className={styles.wrap}>
        <DocumentStatusBar document={document} />

        {status === DOCUMENT_STATUSES.ADDITIONAL_INFORMATION && (
          <AdditionalDocumentsForm documents={uploadAdditionalInfoDocTypes} />
        )}

        <Box className={styles.mainContent}>
          <Box direction="column">
            <FormBuilder
              className={`${styles.formWrap} ${
                status === DOCUMENT_STATUSES.NOT_VERIFIED || !status
                  ? styles.wrapHeight
                  : ''
              }`}
              components={componentsList}
              formConfig={{ defaultValues }}
              onSubmit={handleSubmit}
              formMethods={formMethods}
              hideButton={hideButton}
              formProps={{
                minDateOffset,
                maxDateOffset,
                documentDateValidationMap,
                isLoading: isFetching
              }}
            />
          </Box>

          {showVerificationActions && (
            <Box direction="column" justify="center" flexGrow="1">
              <VerificationActions
                isDisabled={disableVerificationActions}
                onUploadFiles={handleUploadFiles}
              />
            </Box>
          )}
        </Box>

        {status === DOCUMENT_STATUSES.PENDING && (
          <DocumentStatusInformation document={document} />
        )}
      </Box>
    </>
  );
};

export default ProfileDocumentsForm;
