import { Controller, useFormContext } from 'react-hook-form';
import { TextArea, TextareaAutoSize } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import { Rule } from '../../types';
import getFormError from '../../utils/getFormError';
import Control from '../Control';

type TextareaFieldProps = {
  name: string;
  label?: string;
  'data-role'?: string;
  placeholder: string;
  hint?: string;
  classNames?: {
    wrapperClassName?: string;
    labelClassName?: string;
    className?: string;
  };
  rules: Record<string, Rule>;
  disabled?: boolean;
  autoComplete?: string;
  isOnChangeValidation?: boolean;
  customError?: string;
  formProps: {
    dynamicValues?: Record<string, unknown>;
  };
  autoSizeComponent?: boolean;
};

const TextareaField = ({
  name,
  label = '',
  'data-role': dataRole,
  placeholder,
  hint = '',
  classNames = {},
  rules = {},
  disabled = false,
  autoComplete = '',
  isOnChangeValidation = false,
  customError = '',
  formProps = {},
  autoSizeComponent = false,
  ...props
}: TextareaFieldProps) => {
  const { t } = useI18n();
  const methods = useFormContext();
  const {
    control,
    formState: { errors }
  } = methods;
  const { errorMessage, customErrorHandler } = useCustomError(customError);
  const { dynamicValues = {} } = formProps;
  const {
    wrapperClassName = '',
    labelClassName = '',
    className = ''
  } = classNames;
  const errorText = getFormError(name, errors, t) || t(errorMessage) || '';

  useDynamicField({ name, dynamicFieldData: dynamicValues[name] });
  useOnChangeValidate({ name, isOnChangeValidation });

  const TextareaComponent = autoSizeComponent ? TextareaAutoSize : TextArea;

  return (
    <Control
      onClick={customErrorHandler}
      error={errorText}
      data-role={dataRole}
      classNames={{ wrapperClassName, labelClassName }}
      label={t(label)}
    >
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({
          field: {
            /* eslint-disable-next-line @typescript-eslint/no-unused-vars */
            ref,
            ...field
          }
        }) => (
          <TextareaComponent
            placeholder={t(placeholder)}
            data-role={dataRole}
            hint={t(hint)}
            disabled={disabled}
            className={className}
            autoComplete={autoComplete}
            intent={errorText ? 'error' : undefined}
            {...field}
            {...props}
          />
        )}
      />
    </Control>
  );
};

export default TextareaField;
