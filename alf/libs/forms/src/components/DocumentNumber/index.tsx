import { RegisterOptions, useFormContext } from 'react-hook-form';
import { useI18n } from '@namespace/i18n';
import InputField from '../../common/InputField';
import { DOC_TYPE_IDS } from '../../constants';
import {
  DocumentsNumberValidationMap,
  getDocumentsValidation
} from './documentsVerificationMap';

type DocumentNumberProps = {
  name: string;
  rules: RegisterOptions;
  label?: string;
  placeholder?: string;
  dependentName: string;
  documentsNumberValidationMap?: DocumentsNumberValidationMap;
  controlProps?: {
    key?: string;
    [key: string]: unknown;
  };
  'data-role'?: string;
  [key: string]: unknown;
};

const DocumentNumber = ({
  name,
  rules = {},
  label = '',
  placeholder = '',
  dependentName,
  documentsNumberValidationMap = {},
  controlProps = {
    key: ''
  },
  'data-role': dataRole,
  ...props
}: DocumentNumberProps) => {
  const { t } = useI18n();
  const { getValues, watch } = useFormContext();
  const { documentTypeId } = getValues();
  const { value: dependentValue } =
    (dependentName && watch(dependentName)) || {};

  return (
    <InputField
      data-role={`${dataRole}-document-number`}
      name={name}
      key={dependentValue || watch(dependentName)}
      controlProps={controlProps}
      rules={
        DOC_TYPE_IDS.includes(documentTypeId)
          ? {
              ...rules,
              validate: (value) => {
                const { regex, translation } = getDocumentsValidation(
                  getValues(),
                  documentsNumberValidationMap
                );
                return !regex || regex.test(value) ? true : translation;
              }
            }
          : undefined
      }
      {...props}
      label={t(`${label}_${dependentValue}`, t(label))}
      placeholder={t(`${placeholder}_${dependentValue}`, t(placeholder))}
    />
  );
};

export default DocumentNumber;
