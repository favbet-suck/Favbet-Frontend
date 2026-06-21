import { useCallback } from 'react';
import {
  Control,
  Controller,
  ControllerRenderProps,
  FieldValues,
  Path,
  RegisterOptions
} from 'react-hook-form';
import { DateTime } from 'luxon';
import { Box, DatePicker, DateSelectInput } from '@alf/uikit';
import { IS_WIDGET } from '@namespace/widget/src/constants';
import FormFieldError from '../FormFieldError';

import styles from './index.module.css';

type DateValue = DateTime<boolean> | string | null;

type DatePickerFormWrapperProps<
  TFieldValues extends FieldValues = FieldValues
> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  rules?: RegisterOptions;
  error?: string | React.ReactElement;
  hint?: string;
  withTooltip?: boolean;
  onChange: (value: DateValue) => DateValue;
  onClick?: () => void;
  date?: Date;
  datePickerWrapperClassName?: string;
  datePickerContainerClassName?: string;
  'data-role'?: string;
  isTypeSelect?: boolean;
  [key: string]: unknown;
};

const DatePickerFormWrapper = <TFieldValues extends FieldValues = FieldValues>({
  name,
  control,
  rules,
  error,
  hint,
  withTooltip,
  onChange,
  onClick = () => {},
  date,
  datePickerWrapperClassName = styles.datePickerWrapperClassName,
  datePickerContainerClassName = '',
  'data-role': dataRole,
  isTypeSelect,
  ...datePickerProps
}: DatePickerFormWrapperProps<TFieldValues>) => {
  const handleChange = useCallback(
    (fieldOnChange: ControllerRenderProps<FieldValues>['onChange']) =>
      (v: DateValue) => {
        fieldOnChange(onChange(v));
      },
    [onChange]
  );
  const DateComponent = isTypeSelect ? DateSelectInput : DatePicker;

  return (
    <Box
      direction="column"
      className={datePickerContainerClassName}
      onClick={onClick}
      data-role={dataRole ? `${dataRole}-wrapper` : ''}
    >
      <Controller
        render={({ field }) => {
          const { onChange: controllerOnChange, ...controllerFields } = field;
          return (
            <DateComponent
              {...datePickerProps}
              variant={IS_WIDGET ? 'inline' : 'dialog'}
              className={datePickerWrapperClassName}
              error={Boolean(error)}
              onChange={handleChange(controllerOnChange)}
              date={date}
              data-role={dataRole}
              {...controllerFields}
            />
          );
        }}
        rules={rules}
        control={control}
        name={name}
      />
      {!error && hint && <span className={styles.inputHint}>{hint}</span>}
      {error && (
        <FormFieldError
          withTooltip={withTooltip}
          className={
            withTooltip ? styles.inputTooltipError : styles.inputHintError
          }
        >
          {error}
        </FormFieldError>
      )}
    </Box>
  );
};

export default DatePickerFormWrapper;
