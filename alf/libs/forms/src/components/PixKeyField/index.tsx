import { useEffect, useState } from 'react';
import { RegisterOptions, useFormContext } from 'react-hook-form';
import {
  cpfNumberValidator,
  emailValidator,
  regExpValidator
} from '@alf/validators';
import EmailInputField from '../../common/EmailInputField';
import InputField from '../../common/InputField';

const EMAIL_FIELD_TYPE = 'EMAIL';

type PixKeyType = 'CPF' | 'EMAIL' | 'PHONE' | 'EVP';

type FieldTypeProps = {
  placeholder: string;
  rules: RegisterOptions;
  mask?: string;
  maskChar?: null;
};

type PixKeyFieldProps = {
  name: string;
  dependsOnName: string;
  disabled?: boolean;
  placeholder?: string;
  rules?: RegisterOptions;
  [key: string]: unknown;
};

export const mergeRules = (
  ...ruleSets: Record<string, unknown>[]
): RegisterOptions => Object.assign({}, ...ruleSets);

const PixKeyField = ({
  name,
  dependsOnName,
  disabled = false,
  placeholder,
  rules = {},
  ...props
}: PixKeyFieldProps) => {
  const fieldProps: Record<PixKeyType, FieldTypeProps> = {
    CPF: {
      placeholder: 'web_balance_enter_taxID',
      rules: { ...cpfNumberValidator() },
      mask: '999.999.999-99'
    },
    EMAIL: {
      placeholder: 'web_balance_enter_email',
      rules: { ...emailValidator() }
    },
    PHONE: {
      placeholder: 'web_balance_enter_cellPhone',
      rules: { ...regExpValidator(['']) },
      mask: '+55999999999999999999',
      maskChar: null
    },
    EVP: {
      placeholder: 'web_balance_enter_aleatoryKey',
      rules: { ...regExpValidator(['']) }
    }
  };
  const [inputProps, setInputProps] = useState<Partial<FieldTypeProps>>({});
  const fieldTypePlaceholder = inputProps?.placeholder || placeholder;
  const fieldTypeRules = inputProps?.rules || {};
  const fieldTypeMask = inputProps?.mask;
  const fieldTypeMaskChar = inputProps?.maskChar;
  const methods = useFormContext();
  const { watch, resetField } = methods;
  const selectedKeyType: PixKeyType | undefined = watch(dependsOnName);
  useEffect(() => {
    if (selectedKeyType) {
      const currentFieldProps = fieldProps[selectedKeyType] || {};
      resetField('token');
      setInputProps({ ...currentFieldProps });
    }
  }, [resetField, selectedKeyType]);

  const Field =
    selectedKeyType === EMAIL_FIELD_TYPE ? EmailInputField : InputField;

  return (
    <Field
      rules={mergeRules(fieldTypeRules, rules)}
      mask={fieldTypeMask}
      maskChar={fieldTypeMaskChar}
      placeholder={fieldTypePlaceholder}
      disabled={!selectedKeyType || disabled}
      name={name}
      {...props}
    />
  );
};

export default PixKeyField;
