import { ReactElement } from 'react';
import {
  Control,
  Controller,
  FieldValues,
  RegisterOptions
} from 'react-hook-form';
import clsx from 'clsx';
import { BorderBottom, Box, KeyboardDatePicker as Picker } from '@alf/uikit';
import FormFieldError from '../FormFieldError';

import styles from './index.module.css';

type KeyboardDatePickerProps = {
  name: string;
  control: Control<FieldValues>;
  rules?: RegisterOptions;
  error?: string | ReactElement;
  withTooltip?: boolean;
  noErrorMsg?: boolean;
  date?: Date;
  datePickerWrapperClassName?: string;
  datePickerContainerClassName?: string;
  datePickerInputClassName?: string;
  tooltipClassName?: string;
  specificHighlight?: boolean;
  onBlur?: () => void;
  disabled?: boolean;
  onChange?: (e: Date | null, onChange: (value: unknown) => void) => void;
  [key: string]: unknown;
};

const KeyboardDatePicker = ({
  name,
  control,
  rules,
  error,
  withTooltip,
  noErrorMsg,
  date,
  datePickerWrapperClassName = styles.datePickerWrapperClassName,
  datePickerContainerClassName = '',
  datePickerInputClassName = '',
  tooltipClassName = '',
  specificHighlight = false,
  onBlur = () => {},
  disabled,
  ...datePickerProps
}: KeyboardDatePickerProps) => {
  return (
    <Box
      direction="column"
      className={datePickerContainerClassName}
      onBlur={onBlur}
    >
      <Controller
        name={name}
        control={control}
        render={({
          field: { name: fieldName, onChange, onBlur: nativeOnBlur }
        }) => {
          const { onChange: pickerOnChange, ...rest } = datePickerProps;
          return (
            <Picker
              name={fieldName}
              onChange={(e: Date | null) =>
                pickerOnChange?.(e, onChange) ?? onChange(e)
              }
              date={date}
              className={datePickerWrapperClassName}
              inputClassName={datePickerInputClassName}
              error={Boolean(error)}
              disabled={disabled}
              onBlur={nativeOnBlur}
              {...rest}
            />
          );
        }}
        rules={rules}
      />

      {!error && specificHighlight && <BorderBottom />}
      {error && !noErrorMsg && (
        <FormFieldError
          withTooltip={withTooltip}
          className={clsx(
            tooltipClassName,
            withTooltip ? styles.inputTooltipError : styles.inputHintError
          )}
        >
          {error}
        </FormFieldError>
      )}
    </Box>
  );
};

export default KeyboardDatePicker;
