import clsx from 'clsx';
import { Box, Label } from '@alf/uikit';

import styles from './index.module.css';

export const Switch = ({
  inputRef = null,
  onChange = () => {},
  value = false,
  disabled = false,
  name = '',
  className,
  classNames = {},
  'data-role': dataRole,
  isActive,
  ...props
}) => {
  const {
    wrapperClassName = '',
    inputClassName = '',
    switcherClassName = ''
  } = classNames;

  const classes = clsx(
    styles.switch,
    className,
    wrapperClassName,
    disabled && styles.disabled,
    isActive && styles.active
  );

  const onChangeValue = (e) => {
    onChange(e.target.checked);
  };

  return (
    <Label className={classes}>
      <Box data-role={dataRole && `${dataRole}-input`}>
        <input
          ref={inputRef}
          type="checkbox"
          className={`${styles.input} ${inputClassName}`}
          checked={value}
          onChange={onChangeValue}
          name={name}
          disabled={disabled}
          {...props}
        />
      </Box>
      <Box
        className={clsx(
          styles.switcher,
          isActive && styles.on,
          switcherClassName
        )}
      />
    </Label>
  );
};
