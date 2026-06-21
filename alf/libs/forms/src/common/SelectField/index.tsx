import { useCallback, useEffect, useMemo } from 'react';
import { Controller, RegisterOptions, useFormContext } from 'react-hook-form';
import { isEmpty, isFunction } from 'lodash-es';
import { InputSelect, Select, SelectArrowSize } from '@alf/uikit';
import { useLogAmplitude } from '@namespace/analytics';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import SELECT_TYPES from '../../constants/selectTypes';
import useCustomError from '../../hooks/useCustomError';
import useDynamicField from '../../hooks/useDynamicField';
import useInstantValidation from '../../hooks/useInstantValidation';
import useOnChangeValidate from '../../hooks/useOnChangeValidate';
import getFormError from '../../utils/getFormError';
import Control from '../Control';
import { InfoPopover } from './components/InfoPopover';

type SelectOption = {
  value: string | number;
  title?: string;
  name?: string;
  label?: string;
  [key: string]: unknown;
};

type SelectData = {
  value?: string | number | null;
  title?: string;
  target?: {
    value: SelectOption;
  };
};

type ClassNames = {
  containerClassName?: string;
  wrapperClassName?: string;
  labelClassName?: string;
  hintClassName?: string;
};

export type SelectFieldProps = {
  name: string;
  label?: string;
  labelParams?: string[];
  placeholder?: string;
  classNames?: ClassNames;
  disabled?: boolean;
  options?: SelectOption[];
  rules?: RegisterOptions;
  isOnChangeValidation?: boolean;
  customSelectHandler?: (data: SelectData) => unknown;
  onChange?: (value: string | number | null) => void;
  onBlur?: (value: unknown) => unknown;
  clearAfterChange?: Record<string, unknown>;
  formProps?: {
    dynamicValues?: Record<string, unknown>;
  };
  noResetFormData?: boolean;
  customError?: string;
  size?: 's' | 'm';
  arrowSize?: SelectArrowSize;
  'data-role'?: string;
  selectType?: string;
  hasSearch?: boolean;
  validationTypesMsgs?: Record<string, string>;
  enableInstantFieldValidation?: boolean;
  analyticAction?: string;
  disableInputAutoClean?: boolean;
  tooltipText?: string[];
  [key: string]: unknown;
};

const isSelectData = (value: unknown): value is SelectData =>
  typeof value === 'object' && value !== null;

// InputSelect with async loaded options uses object as value,
// while all other forms of Select use plain value.
const SelectField = ({
  name,
  label = '',
  labelParams = [],
  placeholder,
  classNames = {},
  disabled = false,
  options = [],
  rules = {},
  isOnChangeValidation = false,
  customSelectHandler,
  onChange = () => {},
  onBlur = () => {},
  clearAfterChange = {},
  formProps = {},
  noResetFormData = false,
  customError = '',
  size = 's',
  arrowSize = 's',
  'data-role': dataRole = '',
  selectType = '',
  hasSearch = false,
  validationTypesMsgs = {},
  enableInstantFieldValidation = false,
  analyticAction,
  disableInputAutoClean = false,
  tooltipText,
  ...props
}: SelectFieldProps) => {
  const { isDesktop } = useDeviceStore();
  const { t } = useI18n();
  const {
    containerClassName = '',
    wrapperClassName = '',
    labelClassName = '',
    hintClassName = ''
  } = classNames;
  const methods = useFormContext();
  const {
    control,
    formState: { errors },
    watch,
    setValue,
    trigger
  } = methods;
  const fieldWatched = watch(name);
  useInstantValidation(name, enableInstantFieldValidation);
  const { errorMessage, customErrorHandler } = useCustomError(customError);
  const { dynamicValues = {} } = formProps;
  const selectOptions = useMemo(
    () =>
      options.map((option) => ({
        ...option,
        title: option.title || option.name || ''
      })),
    [options]
  );
  const errorText = getFormError(name, errors, t) || t(errorMessage) || '';
  const customErrorMsg = validationTypesMsgs[errorText.toString()];
  const logAmplitude = useLogAmplitude();

  const handleSelect = useCallback(
    (data: SelectData): string | number | SelectOption | null => {
      if (!data || isEmpty(data)) {
        return null;
      }

      if (isFunction(customSelectHandler)) {
        const { value } = data;
        onChange(value ?? null);
        customSelectHandler(data);

        return null;
      }

      let selectedOption: SelectOption;

      if (data.target) {
        // unit testing
        selectedOption = data.target.value;
      } else {
        // actual use
        selectedOption = data as SelectOption;
      }

      const { value, title } = selectedOption;
      // for InputSelect only: return object
      if (value != null && title != null) {
        return selectedOption;
      }

      if (analyticAction) {
        logAmplitude({ actionName: analyticAction });
      }

      // convert to Number if initial option was of Number type.
      const numValue = Number(value);
      const isNumber = value !== '' && Number.isFinite(numValue);
      const hasNumOption =
        isNumber && selectOptions.find(({ value: v }) => numValue === v);
      const finalValue = hasNumOption ? numValue : value;

      onChange(finalValue);

      return finalValue;
    },
    [analyticAction, selectOptions]
  );

  useDynamicField({ name, dynamicFieldData: dynamicValues[name] });

  const clearFields = useCallback(() => {
    for (const [fieldName, fieldValue] of Object.entries(clearAfterChange)) {
      setValue(fieldName, fieldValue);
    }
  }, [clearAfterChange, setValue]);

  const handleChange = useCallback(
    (fieldOnChange: (value: unknown) => void) => (v: SelectData) => {
      fieldOnChange(handleSelect(v));
    },
    [handleSelect]
  );

  const handleBlur = useCallback(
    (fieldOnBlur: (fn: unknown) => void) => (v?: unknown) => {
      if (disableInputAutoClean) {
        trigger(name);
      }

      const blurResult = onBlur(v);
      fieldOnBlur(
        isSelectData(blurResult) ? handleSelect(blurResult) : blurResult
      );
    },
    [disableInputAutoClean, handleSelect, name, onBlur, trigger]
  );

  useOnChangeValidate({ name, isOnChangeValidation });

  useEffect(() => {
    if (!noResetFormData) {
      clearFields();
    }
  }, [fieldWatched]);

  let Component;

  if (selectType === SELECT_TYPES.WITH_INPUT) {
    Component = InputSelect;
  } else {
    Component = Select;
  }

  return (
    <Control
      onClick={customErrorHandler}
      id={name}
      label={t(label, [...labelParams])}
      error={customErrorMsg || errorText}
      classNames={{
        wrapperClassName: containerClassName,
        labelClassName,
        hintClassName
      }}
      data-role={dataRole}
    >
      <Controller
        name={name}
        control={control}
        render={({ field: { ...field } }) => {
          const {
            onChange: controllerOnChange,
            onBlur: controllerOnBlur,
            ...controllerFields
          } = field;
          return (
            <Component
              onChange={handleChange(controllerOnChange)}
              onBlur={handleBlur(controllerOnBlur)}
              placeholder={placeholder ? t(placeholder) : undefined}
              options={selectOptions}
              disabled={disabled}
              className={wrapperClassName}
              data-role={dataRole}
              isDesktop={isDesktop}
              size={size}
              arrowSize={arrowSize}
              hasSearch={hasSearch}
              intent={errorText ? 'error' : undefined}
              emptyText={t('reg.countrySearch.notFound')}
              disableInputAutoClean={disableInputAutoClean}
              contentAfter={
                tooltipText && <InfoPopover tooltipTitle={tooltipText} />
              }
              {...controllerFields}
              {...props}
            />
          );
        }}
        rules={rules}
      />
    </Control>
  );
};

export default SelectField;
