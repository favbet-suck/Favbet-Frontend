import { useCallback, useEffect, useMemo } from 'react';
import {
  Controller,
  FieldValues,
  RegisterOptions,
  useFormContext
} from 'react-hook-form';
import { Input } from '@alf/uikit';
import { hasRulesError, passwordValidator, RuleGroup } from '@alf/validators';
import { useI18n } from '@namespace/i18n';
import { PASSWORD_RULES } from '../../constants';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import getFormError from '../../utils/getFormError';
import { ValidationRule } from '../../utils/password';
import Control from './components/Control';
import useRulesList from './utils/useRulesListState';

import styles from './index.module.css';

type ClassNames = {
  inputClassName?: string;
  containerClassName?: string;
  rulesListWrapper?: string;
};

type PasswordFieldProps = {
  name: string;
  label?: string | React.ReactElement;
  hint?: string;
  placeholder?: string;
  rulesList?: ValidationRule[];
  classNames?: ClassNames;
  rules?: RegisterOptions;
  hideRulesOnBlur?: boolean;
  isOnChangeValidation?: boolean;
  isClearErrorsOnChange?: boolean;
  customError?: string;
  'data-role'?: string;
  formProps?: {
    dynamicValues?: Record<string, unknown>;
  };
  typeValidation?: string;
  showRulesOnChange?: boolean;
  analyticsCallback?: () => void;
  withStandardRules?: boolean;
  autoComplete?: string;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  variant?: string;
  [key: string]: unknown;
};

const toPasswordRule = (
  rules: RegisterOptions,
  getValues: () => FieldValues
) => {
  const { validate } = rules;

  return {
    validate:
      typeof validate === 'function'
        ? (value: unknown) => Boolean(validate(value, getValues()))
        : () => true
  };
};

const PasswordField = ({
  name,
  label = '',
  hint = '',
  placeholder,
  rulesList,
  classNames = {},
  rules = {},
  hideRulesOnBlur = false,
  isOnChangeValidation = false,
  isClearErrorsOnChange = false,
  customError = '',
  'data-role': dataRole = '',
  formProps = {},
  typeValidation = '',
  showRulesOnChange,
  analyticsCallback,
  withStandardRules = false,
  autoComplete = 'new-password',
  onFocus,
  onBlur,
  variant,
  ...props
}: PasswordFieldProps) => {
  const { t } = useI18n();
  const methods = useFormContext();
  const {
    control,
    formState: { errors },
    clearErrors,
    watch,
    getValues
  } = methods;
  const password: string = watch(name, '');

  const rulesListState = useRulesList({
    withErrorRuleType: withStandardRules,
    showRulesOnChange: Boolean(showRulesOnChange),
    rules: withStandardRules ? PASSWORD_RULES : rulesList,
    value: password,
    hideRulesOnBlur
  });
  const { value: textRules, isVisible: isRulesListVisible } = rulesListState;

  const pasRules = useMemo<RegisterOptions>(
    () =>
      passwordValidator(
        textRules,
        '',
        toPasswordRule(rules, getValues),
        typeValidation
      ),
    [rules, textRules, typeValidation]
  );

  const { inputClassName = '', containerClassName = '' } = classNames;
  const { errorMessage, customErrorHandler } = useCustomError(customError);
  const errorText = getFormError(name, errors, t) || t(errorMessage) || '';
  const hasRulesErrorFn =
    typeof hasRulesError === 'function' ? hasRulesError : () => false;
  const hasError = Boolean(
    errorText || hasRulesErrorFn(password, textRules as RuleGroup[])
  );
  const { dynamicValues = {} } = formProps;

  useDynamicField({ name, dynamicFieldData: dynamicValues[name] });
  useOnChangeValidate({ name, isOnChangeValidation });

  useEffect(() => {
    if (isClearErrorsOnChange) {
      clearErrors(name);
    }
  }, [clearErrors, name, isClearErrorsOnChange, password]);

  const handleFocus = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      rulesListState.focus();
      onFocus?.(e);
    },
    [rulesListState, onFocus]
  );

  const handleBlur = useCallback(
    (fieldOnBlur?: (e: React.FocusEvent<HTMLInputElement>) => void) =>
      (e: React.FocusEvent<HTMLInputElement>) => {
        rulesListState.unfocus();

        if (analyticsCallback) {
          setTimeout(() => {
            analyticsCallback();
          }, 0);
        }

        onBlur?.();
        fieldOnBlur?.(e);
      },
    [analyticsCallback, onBlur, rulesListState]
  );

  const controlClassName = { ...classNames };

  if (withStandardRules) {
    controlClassName.rulesListWrapper = styles.standartRulesWrapper;
  }

  return (
    <Control
      data-role={dataRole}
      classNames={controlClassName}
      error={errorText}
      onClick={customErrorHandler}
      value={password}
      isRulesListVisible={isRulesListVisible}
      showRuleError={rulesListState.showRuleError}
      ruleList={textRules}
      hint={hint}
      id={name}
      label={typeof label === 'object' ? label : t(label)}
      variant={variant}
    >
      <Controller
        name={name}
        control={control}
        rules={pasRules}
        render={({
          field: {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            ref,
            ...field
          }
        }) => {
          return (
            <Input
              {...props}
              id={name}
              intent={hasError ? 'error' : undefined}
              type="password"
              autoComplete={autoComplete}
              data-role={dataRole}
              className={inputClassName}
              wrapperClassName={containerClassName}
              placeholder={placeholder ? t(placeholder) : undefined}
              {...field}
              onFocus={handleFocus}
              onBlur={handleBlur(field.onBlur)}
              variant={variant}
            />
          );
        }}
      />
    </Control>
  );
};

export default PasswordField;
