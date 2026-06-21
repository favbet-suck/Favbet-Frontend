import { ReactNode, useEffect } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Checkbox } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import { Rule } from '../../types';
import getFormError from '../../utils/getFormError';
import Control from '../Control';

type CheckboxFieldProps = {
  name: string;
  label?: string;
  LabelComponent?: ReactNode;
  onChange?: (checked: boolean) => void;
  classNames?: {
    wrapperClassName?: string;
    checkboxRootClassName?: string;
    checkboxInputClassName?: string;
    checkboxClassName?: string;
    checkedClassName?: string;
    labelClassName?: string;
  };
  'data-role'?: string;
  rules: Record<string, Rule>;
  isOnChangeValidation?: boolean;
  hint?: string;
  customError?: string;
  formProps?: {
    dynamicValues?: Record<string, unknown>;
  };
  analyticsCallback?: () => void;
};

const CheckboxField = ({
  name,
  label = '',
  LabelComponent,
  classNames = {},
  rules = {},
  isOnChangeValidation = false,
  hint,
  onChange = () => {},
  customError = '',
  formProps = {},
  analyticsCallback,
  'data-role': dataRole,
  ...props
}: CheckboxFieldProps) => {
  const { t } = useI18n();
  const { wrapperClassName = '', checkboxRootClassName } = classNames;
  const methods = useFormContext();
  const {
    control,
    formState: { errors, touchedFields },
    watch
  } = methods;
  const fieldWatched = watch(name);
  const { dynamicValues = {} } = formProps;
  useDynamicField({ name, dynamicFieldData: dynamicValues[name] });
  const { errorMessage, customErrorHandler } = useCustomError(customError);

  useOnChangeValidate({ name, isOnChangeValidation });

  useEffect(() => {
    if (analyticsCallback && touchedFields[name]) {
      setTimeout(() => {
        analyticsCallback();
      }, 0);
    }
    onChange(fieldWatched);
  }, [fieldWatched]);

  return (
    <Control
      error={getFormError(name, errors, t) || t(errorMessage)}
      onClick={customErrorHandler}
      hint={hint}
      classNames={{ wrapperClassName }}
      data-role={dataRole}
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
        }) => {
          const { value: controllerValue, ...controllerFields } = field;
          return (
            <Checkbox
              data-role={dataRole}
              checked={controllerValue}
              label={LabelComponent || t(label)}
              className={checkboxRootClassName}
              classNames={classNames}
              {...controllerFields}
              {...props}
              name={name}
            />
          );
        }}
      />
    </Control>
  );
};

export default CheckboxField;
