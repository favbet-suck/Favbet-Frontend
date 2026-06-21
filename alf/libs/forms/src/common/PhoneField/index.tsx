import { FocusEvent, useCallback, useMemo } from 'react';
import {
  Controller,
  ControllerRenderProps,
  FieldValues,
  RegisterOptions,
  useFormContext
} from 'react-hook-form';
import { Phone, PhoneSearch } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Flag } from '@namespace/icons2';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import { PhoneCode, PhoneValue } from '../../types';
import getFormError from '../../utils/getFormError';
import Control from '../Control';
import { inputValidator as inputValidatorUtil } from './utils/inputValidator';

import styles from './index.module.css';

type PhoneData = {
  number?: string;
  code?: string;
  target?: {
    value?: string;
  };
};

type ClassNames = {
  wrapperClassName?: string;
  containerClassName?: string;
  labelClassName?: string;
  iconContainerClassName?: string;
};

const isRuleWithValue = (
  rule: RegisterOptions['minLength']
): rule is { value: number; message: string } =>
  typeof rule === 'object' && rule !== null && 'value' in rule;

type PhoneFieldProps = {
  name: string;
  label?: string;
  hint?: string;
  classNames?: ClassNames;
  rules?: RegisterOptions;
  disabled?: boolean;
  isOnChangeValidation?: boolean;
  phoneCodes?: PhoneCode[];
  defaultCountry?: string;
  customError?: string;
  formProps?: {
    dynamicValues?: Record<string, unknown>;
  };
  size?: 's' | 'm';
  'data-role'?: string;
  isUseSearch?: boolean;
  preventCodeChange?: boolean;
  validateAsObject?: boolean;
  analyticsCallback?: () => void;
  [key: string]: unknown;
};

export const isSubmit = (e: FocusEvent<HTMLElement>) =>
  /button|submit/.test(e.relatedTarget?.getAttribute('type') || '');

const PhoneField = ({
  name,
  label = '',
  hint,
  classNames = {},
  rules = {},
  disabled = false,
  isOnChangeValidation = false,
  phoneCodes = [],
  defaultCountry,
  customError = '',
  formProps = {},
  size,
  'data-role': dataRole,
  isUseSearch = false,
  preventCodeChange = false,
  validateAsObject = false,
  analyticsCallback,
  ...rest
}: PhoneFieldProps) => {
  const { t } = useI18n();
  const {
    control,
    formState: { errors },
    watch,
    clearErrors
  } = useFormContext();
  const { errorMessage, customErrorHandler } = useCustomError(customError);
  const { disablePhoneCountrySelect } = useOtherSettings();
  const { dynamicValues = {} } = formProps;
  const {
    wrapperClassName = '',
    containerClassName = '',
    labelClassName = '',
    iconContainerClassName = ''
  } = classNames;
  useDynamicField({ name, dynamicFieldData: dynamicValues[name] });
  useOnChangeValidate({ name, isOnChangeValidation, validateAsObject });

  const phoneDataSearch = useMemo(
    () =>
      phoneCodes.map((item) => {
        return {
          ...item,
          title: `+${item.phoneCode} ${item.countryName}`,
          value: item.iso1Code,
          iconElement: (
            <Flag
              key={item.iso1Code}
              iso={item.iso1Code}
              name={item.countryName}
              className={styles.flag}
            />
          )
        };
      }),
    [phoneCodes]
  );

  const { number: phoneNumber = '' } = watch(name) ?? { number: '' };
  const error = getFormError(name, errors, t) || t(errorMessage);
  const intent = useMemo((): 'default' | 'error' | 'success' => {
    if (error) {
      return 'error';
    }
    if (phoneNumber.length) {
      return 'success';
    }
    return 'default';
  }, [error, phoneNumber]);

  const validateMinMax = useCallback(
    (data: PhoneData) => {
      const number = data?.target?.value ?? data?.number ?? '';
      const minRule = rules?.minLength;
      const maxRule = rules?.maxLength;

      if (number) {
        if (isRuleWithValue(minRule) && number.length < minRule.value) {
          const [message, ...params] = Array.isArray(minRule.message)
            ? minRule.message
            : [];
          return message ? t(message, params) : true;
        }
        if (isRuleWithValue(maxRule) && number.length > maxRule.value) {
          const [message, ...params] = Array.isArray(maxRule.message)
            ? maxRule.message
            : [];
          return message ? t(message, params) : true;
        }
      }
      return Boolean(number.length) || Boolean(rules.required);
    },
    [rules, t]
  );

  const inputValidator = useCallback(
    (number: number | string) =>
      inputValidatorUtil({
        phoneCodes,
        preventCodeChange,
        defaultCountry: defaultCountry || ''
      })(number.toString()),
    [phoneCodes, preventCodeChange, defaultCountry]
  );

  const createInputValue = useCallback(
    (data: PhoneData | PhoneValue): PhoneValue => {
      const { number = '', code = '', ...restData } = data;
      const matchedCountry = getCountryByPhoneNumber(phoneCodes, number);

      return {
        number,
        code: code || matchedCountry?.phoneCode || '',
        ...restData
      };
    },
    [phoneCodes]
  );

  const handleEventChange = useCallback(
    (onChange: ControllerRenderProps<FieldValues>['onChange']) =>
      (data: PhoneValue) => {
        const validData = createInputValue(data);

        onChange(validData);
        clearErrors(name);

        return validData;
      },
    [clearErrors, name, createInputValue]
  );

  const handleChange = useCallback(
    (onChange: ControllerRenderProps<FieldValues>['onChange']) =>
      (data: PhoneValue) => {
        const validData = createInputValue(data);

        onChange(validData);
      },
    [createInputValue]
  );

  const handleBlur = useCallback(
    (onBlur: ControllerRenderProps<FieldValues>['onBlur']) =>
      (e?: FocusEvent<HTMLElement>) => {
        if (e && isSubmit(e)) {
          return;
        }
        onBlur();

        if (analyticsCallback) {
          setTimeout(() => {
            analyticsCallback();
          }, 1000);
        }
      },
    [analyticsCallback]
  );

  const text = t('reg.phoneCodeSearch.notFound');
  const placeholderText = t('register.steps.personalInfo.mobilePlaceholder');

  const commonComponentProps = {
    ...rest,
    intent,
    disabled,
    'data-role': dataRole
  };

  const renderComponent =
    (withSearch: boolean) =>
    ({
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      field: { ref, ...field }
    }: {
      field: ControllerRenderProps<FieldValues>;
    }) => {
      const {
        value: { number = '', isoCode = '', code = '' } = {},
        onChange,
        onBlur,
        ...props
      } = field;

      return withSearch ? (
        <PhoneSearch
          {...commonComponentProps}
          onChange={handleEventChange(onChange)}
          onBlur={handleBlur(onBlur)}
          codesListItems={phoneDataSearch}
          classNames={{
            iconContainerClassName
          }}
          codesListProps={{
            size,
            placeholderText,
            text
          }}
          validator={inputValidator}
          value={{
            number,
            isoCode
          }}
          {...props}
          withCountrySelect={!disablePhoneCountrySelect}
        />
      ) : (
        <Phone
          {...commonComponentProps}
          onChange={handleChange(onChange)}
          phoneCodes={phoneCodes}
          defaultCountry={defaultCountry}
          value={{
            number,
            isoCode,
            code
          }}
          size={size}
          {...props}
        />
      );
    };

  return (
    <Control
      error={error}
      hint={hint}
      classNames={{
        className: containerClassName,
        wrapperClassName,
        labelClassName
      }}
      onClick={customErrorHandler}
      label={t(label)}
      data-role={dataRole}
    >
      <Controller
        render={renderComponent(isUseSearch)}
        control={control}
        name={name}
        rules={{
          ...rules,
          ...((isRuleWithValue(rules?.minLength) ||
            isRuleWithValue(rules?.maxLength)) && {
            validate: validateMinMax
          })
        }}
      />
    </Control>
  );
};

export default PhoneField;

function getCountryByPhoneNumber(
  countries: PhoneCode[] = [],
  value = ''
): PhoneCode | undefined {
  return countries
    .sort((a, b) => (a.phoneCode.length < b.phoneCode.length ? 1 : -1))
    .find((i) => value.replace('+', '').startsWith(i.phoneCode));
}
