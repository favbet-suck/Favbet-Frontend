import {
  ComponentType,
  FC,
  ReactNode,
  Ref,
  SVGProps,
  useCallback,
  useId
} from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { ELEMENT_NAMES, getPartnerComponent } from '@namespace/themes';
import { AText } from '../AText';
import { Box } from '../Box';
import CheckedCheckbox from './img/checked-checkbox.svg';
import UnCheckedCheckbox from './img/un-checked-checkbox.svg';

import styles from './index.module.css';

interface CheckboxClassNames {
  checkboxInputClassName?: string;
  checkboxClassName?: string;
  checkedClassName?: string;
  labelClassName?: string;
}

export interface CheckboxProps {
  label?: ReactNode;
  className?: string;
  inputRef?: Ref<HTMLInputElement> | null;
  checkedIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  uncheckedIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  onChange?: (checked: boolean) => void;
  onBlur?: (checked: boolean) => void;
  onClick?: () => void;
  checked?: boolean;
  disabled?: boolean;
  size?: 's' | 'm';
  name?: string;
  iconElement?: ReactNode;
  classNames?: CheckboxClassNames;
  truncateText?: boolean;
  'data-role'?: string;
}

export const BaseCheckbox: FC<CheckboxProps> = ({
  label,
  className,
  inputRef = null,
  checkedIcon,
  uncheckedIcon,
  onChange = noop,
  onBlur = noop,
  onClick = noop,
  checked = false,
  disabled = false,
  size = 's',
  name = '',
  iconElement,
  classNames = {},
  truncateText = false,
  'data-role': dataRole = 'checkbox',
  ...props
}) => {
  const id = useId();
  const {
    checkboxInputClassName,
    checkboxClassName,
    checkedClassName,
    labelClassName
  } = classNames;
  const classes = clsx([
    styles.root,
    className,
    styles[size],
    disabled && styles.disabled,
    checked && clsx(styles.checked, checkedClassName)
  ]);

  const handleChange = useCallback(
    (value: boolean) => {
      onChange(value);
      onBlur(value);
    },
    [onChange, onBlur]
  );

  const CheckedIcon = checkedIcon ?? CheckedCheckbox;
  const UncheckedIcon = uncheckedIcon ?? UnCheckedCheckbox;

  const CheckboxIcon = checked ? CheckedIcon : UncheckedIcon;

  return (
    <label htmlFor={id} className={classes}>
      <input
        data-role={dataRole}
        ref={inputRef}
        type="checkbox"
        id={id}
        className={clsx(styles.input, checkboxInputClassName)}
        checked={checked}
        onChange={(e) => handleChange(e.target.checked)}
        onBlur={(e) => onBlur(e.target.checked)}
        onClick={onClick}
        name={name}
        disabled={disabled}
        {...props}
      />
      <Box
        data-role={`${dataRole}-element${checked ? '-checked' : ''}`}
        className={clsx(styles.checkbox, checkboxClassName)}
        align="center"
      >
        <CheckboxIcon className={styles.checkboxIcon} />
      </Box>
      {(iconElement || label) && (
        <Box gap="xs" className={styles.labelWrapper}>
          {iconElement}
          {label && (
            <AText
              data-role={`${dataRole}-label`}
              className={clsx([
                styles.label,
                labelClassName,
                truncateText && styles.labelTruncated
              ])}
              size={size}
              breed="R"
            >
              {label}
            </AText>
          )}
        </Box>
      )}
    </label>
  );
};

export const Checkbox: FC<CheckboxProps> = getPartnerComponent(
  BaseCheckbox,
  ELEMENT_NAMES.CHECKBOX
);
