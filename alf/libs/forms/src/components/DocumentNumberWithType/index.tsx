import { RegisterOptions } from 'react-hook-form';
import { Box } from '@alf/uikit';
import SelectField from '../../common/SelectField';
import DocumentNumber from '../DocumentNumber';
import { DocumentsNumberValidationMap } from '../DocumentNumber/documentsVerificationMap';

import styles from './index.module.css';

type DocumentNumberWithTypeProps = {
  documentName: string;
  typeName: string;
  dependentName: string;
  labelType: string;
  placeholderType: string;
  options: {
    name: string;
    value: string | number;
  }[];
  labelDoc: string;
  placeholderDoc: string;
  disabled?: boolean;
  classNames?: {
    wrapperClassName: string;
  };
  rules?: RegisterOptions;
  documentsNumberValidationMap?: DocumentsNumberValidationMap;
  clearAfterChange?: Record<string, unknown>;
  noResetFormData?: boolean;
  documentNumberProps?: Partial<React.ComponentProps<typeof DocumentNumber>>;
};

const DocumentNumberWithType = ({
  documentName,
  typeName,
  dependentName,
  labelType,
  placeholderType,
  options,
  labelDoc,
  placeholderDoc,
  disabled,
  classNames = {
    wrapperClassName: ''
  },
  rules = {},
  documentsNumberValidationMap,
  clearAfterChange,
  noResetFormData,
  documentNumberProps = {}
}: DocumentNumberWithTypeProps) => {
  return (
    <Box
      top="m"
      className={`${classNames.wrapperClassName} ${styles.documentContainer}`}
    >
      <SelectField
        name={typeName}
        label={labelType}
        placeholder={placeholderType}
        options={options}
        classNames={{ containerClassName: styles.fieldWrap }}
        disabled={disabled}
        clearAfterChange={clearAfterChange}
        noResetFormData={noResetFormData}
      />
      <DocumentNumber
        {...documentNumberProps}
        name={documentName}
        dependentName={dependentName}
        label={labelDoc}
        placeholder={placeholderDoc}
        documentsNumberValidationMap={documentsNumberValidationMap}
        disabled={disabled}
        rules={rules}
        classNames={{ wrapperClassName: styles.marginTop }}
      />
    </Box>
  );
};

export default DocumentNumberWithType;
