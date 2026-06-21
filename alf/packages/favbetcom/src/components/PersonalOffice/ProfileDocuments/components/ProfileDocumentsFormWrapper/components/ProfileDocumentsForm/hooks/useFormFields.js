import { useCallback, useMemo } from 'react';
import { FORM_COMPONENTS_TYPES, FORM_VALIDATION_TYPES } from '@namespace/forms';
import { useDidUpdateEffect } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import mapCountries from '../utils/mapCountries';

import styles from '../index.module.css';

const useFormFields = ({
  formMethods,
  countries,
  disabledCitizenship,
  isDisabled,
  documentTypeOptions,
  config
}) => {
  const { documentsNumberValidationMap, noResetFormData } = config;

  const { f } = useI18n();

  const { watch, setValue, clearErrors } = formMethods;

  const citizenshipFieldValue = watch('citizenship');
  const documentTypeIdFieldValue = watch('documentTypeId');

  const citizenshipCountries = useMemo(
    () => countries.map(mapCountries),
    [countries]
  );

  useDidUpdateEffect(() => {
    setValue('documentNumber', '');
    clearErrors('documentNumber', '');
  }, [citizenshipFieldValue, documentTypeIdFieldValue, setValue, clearErrors]);

  const handleWeekDayFormat = useCallback(
    (weekDay) => f.localizeWeekDay(weekDay, true),
    [f]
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
      },
      'data-role': 'documents-form-citizenship'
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
      documentNumberProps: {
        controlProps: {
          // In order to reflect "documentsNumberValidationMap" update we're updating Control's "key" field
          key: citizenshipFieldValue
        },
        isOnChangeValidation: true
      },
      documentsNumberValidationMap:
        citizenshipFieldValue === 'UA'
          ? documentsNumberValidationMap
          : undefined,
      clearAfterChange: {
        documentNumber: '',
        documentPlaceDate: '',
        documentPlace: ''
      },
      noResetFormData,
      'data-role': 'documents-form'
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
      dependentName: 'documentTypeId',
      'data-role': 'documents-form-date'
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
      disabled: isDisabled,
      'data-role': 'documents-form-place',
      isOnChangeValidation: true
    }
  ];

  if (!isDisabled) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.documents.confirm',
      'data-role': 'documents-form-btn-confirm',
      classNames: {
        className: `${styles.saveBtn}`
      }
    });
  }

  return componentsList;
};

export default useFormFields;
