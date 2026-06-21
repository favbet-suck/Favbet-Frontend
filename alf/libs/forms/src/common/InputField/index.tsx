import {
  ChangeEvent,
  FocusEvent,
  ReactElement,
  useCallback,
  useEffect
} from 'react';
import {
  Controller,
  ControllerRenderProps,
  FieldValues,
  RegisterOptions,
  useFormContext
} from 'react-hook-form';
import clsx from 'clsx';
import { isEmpty } from 'ramda';
import { Input, InputSize, InputType } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useHandleDependsOnFieldChange from '../../hooks/useHandleDependsOnFieldChange';
import useInstantValidation from '../../hooks/useInstantValidation';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import getFormError from '../../utils/getFormError';
import Control from '../Control';

import styles from './index.module.css';

type ClassNames = {
  inputClassName?: string;
  containerClassName?: string;
  labelClassName?: string;
  wrapperClassName?: string;
};

type ErrorTextHandlerParams = {
  text: string | ReactElement | null;
  value: unknown;
  clearErrors: ReturnType<typeof useFormContext>['clearErrors'];
};

type InputFieldProps = {
  name: string;
  label?: string | ReactElement;
  labelParams?: string[];
  hint?: string;
  withTooltip?: boolean;
  noErrorMsg?: boolean;
  classNames?: ClassNames;
  rules?: RegisterOptions;
  allowClean?: boolean;
  isOnChangeValidation?: boolean;
  isClearErrorsOnChange?: boolean;
  customError?: string;
  formProps?: {
    dynamicValues?: Record<string, unknown>;
  };
  inputType?: InputType;
  'data-role'?: string;
  placeholder?: string;
  size?: InputSize;
  iconSize?: string;
  disableAutocompleteFieldsAbove?: boolean;
  controlProps?: {
    key?: string;
  };
  enableInstantFieldValidation?: boolean;
  analyticsCallback?: () => void;
  enableTrimSpaces?: boolean;
  postInputLabel?: string;
  dependsOnField?: string;
  errorTextHandler?: (params: ErrorTextHandlerParams) => void;
  transformValue?: (value: string) => string | undefined;
  onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: FocusEvent<HTMLInputElement>) => void;
  mask?: string;
  variant?: string;
  [key: string]: unknown;
};

const InputField = ({
  name,
  label = '',
  labelParams = [],
  hint = '',
  withTooltip,
  noErrorMsg,
  classNames = {},
  rules = {},
  allowClean = false,
  isOnChangeValidation = false,
  isClearErrorsOnChange = false,
  isClearErrorsOnFocus = false,
  customError = '',
  formProps = {},
  inputType = 'text',
  'data-role': dataRole,
  placeholder = '',
  size = 's',
  iconSize,
  disableAutocompleteFieldsAbove = false,
  controlProps = {
    key: ''
  },
  enableInstantFieldValidation = false,
  analyticsCallback,
  enableTrimSpaces = false,
  postInputLabel = '',
  dependsOnField = '',
  errorTextHandler = () => {},
  transformValue,
  maskChar = '',
  variant,
  ...props
}: InputFieldProps) => {
  const { t } = useI18n();
  useHandleDependsOnFieldChange(dependsOnField, name);
  useInstantValidation(name, enableInstantFieldValidation);
  const {
    inputClassName = '',
    containerClassName = '',
    labelClassName = ''
  } = classNames;
  const methods = useFormContext();
  const {
    control,
    clearErrors,
    formState: { errors },
    setValue,
    watch,
    resetField
  } = methods;
  const { dynamicValues = {} } = formProps;

  const fieldValue = watch(name);

  useEffect(() => {
    if (maskChar) {
      const maskValue = Array.from({ length: props.mask?.length || 0 })
        .fill(maskChar || '')
        .join('');

      if (String(fieldValue) === maskValue) {
        resetField(name);
      }
    }
  }, [fieldValue, maskChar, resetField, props, name]);

  useDynamicField({ name, dynamicFieldData: dynamicValues[name] });

  const { errorMessage, customErrorHandler } = useCustomError(customError);
  const onClean = useCallback(
    (value = '') => setValue(name, value),
    [setValue, name]
  );

  useEffect(() => {
    if (isClearErrorsOnChange) {
      clearErrors(name);
    }
  }, [clearErrors, name, isClearErrorsOnChange, fieldValue]);

  const handleAnalyticAction = useCallback(() => {
    if (analyticsCallback) {
      setTimeout(() => {
        analyticsCallback();
      }, 0);
    }
  }, [analyticsCallback]);

  const handleBlur = useCallback(
    (fn?: ControllerRenderProps<FieldValues>['onBlur']) =>
      (e: FocusEvent<HTMLInputElement>) => {
        props.onBlur?.(e);

        if (enableTrimSpaces) {
          const trimmedValue = e.target.value.trim();
          e.target.value = trimmedValue;
          setValue(name, trimmedValue);
        }
        fn?.();
        handleAnalyticAction();
      },
    [enableTrimSpaces, handleAnalyticAction, name, props, setValue]
  );
  const onFocus = useCallback(
    (e: FocusEvent<HTMLInputElement>) => {
      props.onFocus?.(e);

      if (isClearErrorsOnFocus) {
        clearErrors(name);
      }
    },
    [name, clearErrors, props, isClearErrorsOnFocus]
  );

  const handleChange = useCallback(
    (onChange: ControllerRenderProps<FieldValues>['onChange']) =>
      (e: ChangeEvent<HTMLInputElement>) => {
        if (transformValue) {
          const transformedValue = transformValue(e.target.value);

          if (transformedValue !== undefined) {
            e.target.value = transformedValue;
            onChange(e);
          }
        } else {
          onChange(e);
        }
      },
    [transformValue]
  );

  const inputLabel =
    typeof label === 'object' ? label : t(label, [...labelParams]);
  const errorText = getFormError(name, errors, t) || t(errorMessage) || '';
  useEffect(() => {
    errorTextHandler({ text: errorText, value: fieldValue, clearErrors });
  }, [clearErrors, errorText, errorTextHandler, fieldValue]);

  useOnChangeValidate({ name, isOnChangeValidation });

  return (
    <Control
      key={controlProps.key}
      classNames={{
        ...classNames,
        wrapperClassName: clsx(
          classNames?.wrapperClassName,
          disableAutocompleteFieldsAbove && styles.wrapperClassName
        )
      }}
      error={errorText}
      hint={hint}
      withTooltip={withTooltip}
      noErrorMsg={noErrorMsg}
      onClick={customErrorHandler}
      id={name}
      size={size}
      label={inputType !== 'hidden' ? inputLabel : ''}
      postInputLabel={postInputLabel}
      data-role={dataRole}
      variant={variant}
    >
      {disableAutocompleteFieldsAbove && (
        <>
          <input type="text" className={styles.hideInput} />
        </>
      )}
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({
          field: {
            /* eslint-disable-next-line @typescript-eslint/no-unused-vars */
            ref,
            onBlur,
            onChange,
            ...field
          }
        }) => {
          return (
            <Input
              {...props}
              id={name}
              size={size}
              iconSize={iconSize || size}
              clearable={allowClean}
              onChange={handleChange(onChange)}
              onClean={onClean}
              onBlur={handleBlur(onBlur)}
              onFocus={onFocus}
              data-role={dataRole}
              type={inputType}
              placeholder={t(placeholder)}
              className={inputClassName}
              wrapperClassName={containerClassName}
              intent={errorText ? 'error' : 'default'}
              postInputLabel={postInputLabel}
              labelClassName={labelClassName}
              aria-invalid={!isEmpty(errors)}
              variant={variant}
              {...field}
            />
          );
        }}
      />
    </Control>
  );
};

export default InputField;
