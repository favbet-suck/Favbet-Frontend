import React, { ReactElement } from 'react';
import {
  Control as RHFControl,
  Controller,
  ControllerProps,
  FieldValues,
  Path
} from 'react-hook-form';
import Control from '../Control';

type ClassNames = {
  className?: string;
  hintClassName?: string;
  labelClassName?: string;
  wrapperClassName?: string;
  hintErrorClassName?: string;
};

type InputFieldControlProps<TFieldValues extends FieldValues = FieldValues> = {
  disableAutocompleteFieldsAbove?: boolean;
  styles: {
    hideInput?: string;
    [key: string]: string | undefined;
  };
  name: Path<TFieldValues>;
  control: RHFControl<TFieldValues>;
  rules?: ControllerProps<TFieldValues, Path<TFieldValues>>['rules'];
  render: ControllerProps<TFieldValues, Path<TFieldValues>>['render'];
  classNames?: ClassNames;
  error?: string | ReactElement;
  hint?: string;
  withTooltip?: boolean;
  onClick?: () => void;
  id?: string;
  size?: string;
  label?: string;
  'data-role'?: string;
  postInputLabel?: string;
  variant?: string;
  // eslint-disable-next-line react/no-unused-prop-types
  buttonProps?: object;
};

const InputFieldControl = <TFieldValues extends FieldValues = FieldValues>({
  disableAutocompleteFieldsAbove = false,
  styles,
  name,
  control,
  rules,
  render,
  classNames,
  error,
  hint,
  withTooltip = false,
  onClick,
  id,
  size,
  label,
  'data-role': dataRole,
  postInputLabel,
  variant
}: InputFieldControlProps<TFieldValues>) => (
  <Control
    classNames={classNames}
    error={error}
    hint={hint}
    withTooltip={withTooltip}
    onClick={onClick}
    id={id}
    size={size}
    label={label}
    postInputLabel={postInputLabel}
    data-role={dataRole}
    variant={variant}
  >
    {disableAutocompleteFieldsAbove && (
      <input type="text" className={styles.hideInput} />
    )}
    <Controller name={name} control={control} rules={rules} render={render} />
  </Control>
);

export default InputFieldControl;
