import {
  FocusEvent,
  ReactElement,
  useCallback,
  useEffect,
  useState
} from 'react';
import {
  ControllerRenderProps,
  FieldValues,
  RegisterOptions,
  useFormContext
} from 'react-hook-form';
import { Input, InputSize, InputType } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useInstantValidation from '../../hooks/useInstantValidation';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import getFormError from '../../utils/getFormError';
import DefaultInputFieldControl from '../InputFieldControl';
import { MisspelledDomainHint } from './components/MisspelledDomainHint';
import { isEmailDomainMisspelled } from './utils/isEmailDomainMisspelled';
import { EmailSuggestionsWrapper } from './EmailSuggestionsWrapper';

import styles from './index.module.css';

type ClassNames = {
  className?: string;
  hintClassName?: string;
  labelClassName?: string;
  wrapperClassName?: string;
  hintErrorClassName?: string;
  [key: string]: string | undefined;
};

type EmailInputFieldProps = {
  name: string;
  label?: string | ReactElement;
  labelParams?: string[];
  hint?: string;
  withTooltip?: boolean;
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
  disableAutocompleteFieldsAbove?: boolean;
  controlProps?: {
    key?: string;
  };
  enableInstantFieldValidation?: boolean;
  analyticsCallback?: () => void;
  iconSize?: InputSize;
  isDomainValidationEnabled?: boolean;
  domains?: string[];
  InputFieldControl?: typeof DefaultInputFieldControl;
  inputFieldControlProps?: Record<string, unknown>;
  buttonProps?: object;
  variant?: string;
  [key: string]: unknown;
};

const EmailInputField = ({
  name,
  label = '',
  labelParams = [],
  hint = '',
  withTooltip,
  classNames = {},
  rules = {},
  allowClean = false,
  isOnChangeValidation = false,
  isClearErrorsOnChange = false,
  customError = '',
  formProps = {},
  inputType = 'text',
  'data-role': dataRole,
  placeholder = '',
  size = 's',
  disableAutocompleteFieldsAbove = false,
  controlProps = {},
  enableInstantFieldValidation = false,
  analyticsCallback,
  iconSize,
  isDomainValidationEnabled = false,
  domains = [],
  InputFieldControl = DefaultInputFieldControl,
  inputFieldControlProps = {},
  buttonProps,
  variant,
  ...props
}: EmailInputFieldProps) => {
  const [isDomainMisspelled, setIsDomainMisspelled] = useState(false);

  const { t } = useI18n();
  useInstantValidation(name, enableInstantFieldValidation);
  const {
    inputClassName = '',
    containerClassName = '',
    misspellHintClassName = ''
  } = classNames;
  const methods = useFormContext();
  const {
    control,
    clearErrors,
    formState: { errors },
    setValue,
    watch
  } = methods;
  const { dynamicValues = {} } = formProps;

  const fieldValue = watch(name);

  useDynamicField({ name, dynamicFieldData: dynamicValues[name] });

  const { errorMessage, customErrorHandler } = useCustomError(customError);
  const onClean = useCallback(
    (value = '') => setValue(name, value),
    [setValue, name]
  );

  const handleBlur = useCallback(
    (onBlur?: ControllerRenderProps<FieldValues>['onBlur']) =>
      (e: FocusEvent<HTMLInputElement>) => {
        const validValue = e.target.value.trim();

        e.target.value = validValue;

        if (analyticsCallback) {
          setTimeout(() => {
            analyticsCallback();
          }, 0);
        }

        setValue(name, validValue);
        onBlur?.();

        if (isDomainValidationEnabled) {
          const isMisspelled = isEmailDomainMisspelled(validValue, domains);

          setIsDomainMisspelled(isMisspelled);
        }
      },
    [analyticsCallback, name, isDomainValidationEnabled, domains, setValue]
  );

  useEffect(() => {
    if (isClearErrorsOnChange) {
      clearErrors();
    }
  }, [clearErrors, isClearErrorsOnChange, fieldValue]);

  const inputLabel =
    typeof label === 'object' ? label : t(label, [...labelParams]);
  const errorText = getFormError(name, errors, t) || t(errorMessage) || '';

  useOnChangeValidate({ name, isOnChangeValidation });

  const setEmailValue = useCallback(
    (value: string) => {
      setValue(name, value, { shouldValidate: true, shouldDirty: true });
    },
    [setValue, name]
  );

  const controllerRender = ({
    field: {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      ref,
      onBlur,
      ...field
    }
  }: {
    field: ControllerRenderProps<FieldValues>;
  }) => (
    <EmailSuggestionsWrapper
      emailValue={fieldValue}
      setEmailValue={setEmailValue}
    >
      <Input
        {...props}
        id={name}
        size={iconSize || size}
        clearable={allowClean}
        onClean={onClean}
        data-role={dataRole}
        type={inputType}
        placeholder={t(placeholder)}
        className={inputClassName}
        wrapperClassName={containerClassName}
        intent={errorText ? 'error' : 'default'}
        onBlur={handleBlur(onBlur)}
        variant={variant}
        {...field}
      />
    </EmailSuggestionsWrapper>
  );

  return (
    <>
      <InputFieldControl
        disableAutocompleteFieldsAbove={disableAutocompleteFieldsAbove}
        name={name}
        control={control}
        rules={rules}
        render={controllerRender}
        key={controlProps.key}
        classNames={classNames}
        error={errorText}
        hint={hint}
        withTooltip={withTooltip}
        onClick={customErrorHandler}
        styles={styles}
        id={name}
        size={size}
        label={inputType !== 'hidden' ? inputLabel.toString() : ''}
        data-role={dataRole}
        buttonProps={buttonProps}
        variant={variant}
        {...inputFieldControlProps}
      />
      {!errorText && isDomainMisspelled && (
        <MisspelledDomainHint className={misspellHintClassName} />
      )}
    </>
  );
};

export default EmailInputField;
