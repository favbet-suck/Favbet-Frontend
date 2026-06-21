// @TODO refactor file
import { useCallback, useEffect, useMemo } from 'react';
import { find, isEmpty } from 'lodash-es';
import { AText, Box, InfoMessage } from '@alf/uikit';
import {
  DOCUMENT_STATUSES,
  DOCUMENT_TYPES,
  DocumentStatusBar,
  DocumentStatusInformation,
  makeDataForApi
} from '@namespace/account';
import { useReferenceState, useReferenceStore } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useSaveDocuments } from '@namespace/user';
import {
  useAccountStatuses,
  userActions,
  useUserStore
} from '@namespace/user/src/store';
import {
  PROFILE_DOCUMENTS_COMPONENTS_TYPE,
  profileDocumentsComponentsMap
} from './constants';

import styles from './index.module.css';

const { FETCH_USER_DATA, SET_DOCUMENTS } = userActions;

const DocumentForm = ({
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
  const {
    minDateOffset,
    maxDateOffset,
    documentDateValidationMap,
    noResetFormData,
    documentsNumberValidationMap
  } = config;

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

  const { isDocumentsUpload = false } = useAccountStatuses();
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
    () =>
      countries.map(({ countryName, iso1Code }) => ({
        name: countryName,
        value: iso1Code
      })),
    [countries]
  );

  const getCitizenship = () => {
    return citizenship || countryId || defaultCitizenshipCountry;
  };
  const getDocumentType = () =>
    find(documentTypeOptions, ['value', documentTypeId || 1]);

  const defaultValues = {
    documentNumber,
    documentPlace,
    documentPlaceDate: documentPlaceDate || '',
    documentTypeId: getDocumentType()?.value,
    citizenship: getCitizenship(),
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
  const { setValue } = formMethods;
  useEffect(() => {
    setValue('pin', pin);
  }, [setValue, pin]);
  useEffect(() => {
    setValue('citizenship', defaultValues.citizenship);
  }, [setValue, defaultValues.citizenship]);
  const handleWeekDayFormat = useCallback(
    (weekDay) => f.localizeWeekDay(weekDay, true),
    [f]
  );
  const submit = useCallback(
    async (fieldsData) => {
      setExec(true);
      if (isDisabled) {
        if (onSuccess) {
          await onSuccess();
        }
      } else {
        setDocumentsData(makeDataForApi({ f, ...fieldsData }));
        setExec(true);
      }
    },
    [f, setExec, onSuccess, isDisabled, setDocumentsData]
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'citizenship',
      label: 'personalOffice.documents.citizenship',
      options: citizenshipCountries,
      disabled: disabledCitizenship || isDisabled,
      classNames: {
        containerClassName: styles.fieldWrap
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.DOCUMENT_NUMBER_WITH_TYPE,
      documentName: 'documentNumber',
      typeName: 'documentTypeId',
      dependentName: 'documentTypeId',
      labelDoc: 'personalOffice.documents.documentNumber',
      placeholderDoc: 'personalOffice.documents.documentNumberPlaceholder',
      labelType: 'personalOffice.documents.documentType',
      placeholderType: 'personalOffice.documents.selectDocumentType',
      options: documentTypeOptions,
      disabled: isDisabled,
      classNames: { wrapperClassName: styles.fieldWrap },
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      documentsNumberValidationMap,
      clearAfterChange: {
        documentNumber: '',
        documentPlaceDate: '',
        documentPlace: ''
      },
      noResetFormData
    },
    {
      type: FORM_COMPONENTS_TYPES.REG_DATE_PICKER,
      name: 'documentPlaceDate',
      label: 'personalOffice.documents.documentDate',
      placeholder: 'personalOffice.documents.documentDatePlaceholder',
      formatWeekDay: handleWeekDayFormat,
      format: 'dd.MM.yyyy',
      classNames: {
        datePickerWrapperClassName: styles.fieldWrap
      },
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      disabled: isDisabled,
      dependentName: 'documentTypeId'
    },
    {
      type: FORM_COMPONENTS_TYPES.TEXTAREA,
      name: 'documentPlace',
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      label: 'personalOffice.documents.documentPlace',
      placeholder: 'personalOffice.documents.documentPlacePlaceholder',
      resize: 'none',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      disabled: isDisabled
    }
  ];

  if (!isDisabled) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.documents.confirm',
      classNames: {
        className: `${styles.saveBtn}`
      }
    });
  }

  const onUploadFiles = useCallback(() => {
    if (onSuccess) {
      onSuccess();
    }
  }, [onSuccess]);

  if (status === DOCUMENT_STATUSES.NOT_VERIFIED || !status) {
    componentsList.push({
      type: PROFILE_DOCUMENTS_COMPONENTS_TYPE.MAKE_PHOTO_OR_UPLOAD_DOCUMENTS_BUTTONS,
      isDisabled: isDisabled && !isDefaultRegisteredUser,
      onUploadFiles,
      disabledMakePhoto:
        (documentTypeId !== DOCUMENT_TYPES.PASSPORT &&
          documentTypeId !== DOCUMENT_TYPES.IDCARD) ||
        isDefaultRegisteredUser ||
        isDocumentsUpload
    });
  }

  if (citizenshipCountries.length) {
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
          <Box direction="column">
            <FormBuilder
              className={`${styles.formWrap} ${
                status === DOCUMENT_STATUSES.NOT_VERIFIED || !status
                  ? styles.wrapHeight
                  : ''
              }`}
              components={componentsList}
              formConfig={{ defaultValues }}
              componentsMap={profileDocumentsComponentsMap}
              onSubmit={submit}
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
          {(status === DOCUMENT_STATUSES.PENDING ||
            status === DOCUMENT_STATUSES.ADDITIONAL_INFORMATION) && (
            <DocumentStatusInformation document={document} />
          )}
        </Box>
      </>
    );
  }
  return null;
};

export default DocumentForm;
