import { FC, useCallback } from 'react';
import clsx from 'clsx';
import { COLOR_SCHEME } from '../../../../../../../../constants';
import { Checkbox } from '../../../../../../../Checkbox';
import { ContentRowProps } from '../../../../../../types';

import styles from './index.module.css';

export const ContentRow: FC<ContentRowProps> = ({
  value,
  title,
  iconElement,
  isActive,
  disabled,
  onChange,
  size,
  intentType,
  showCheckbox = true,
  className,
  'data-role': dataRole
}) => {
  const onCheckboxChange = useCallback(
    (checked: boolean) => onChange?.(value, checked),
    [onChange, value]
  );

  const intentTypeSecondary = intentType === COLOR_SCHEME.SECONDARY;

  const classNames = {
    checkboxClassName: clsx(
      intentTypeSecondary
        ? styles.checkboxClassNameSecondary
        : styles.checkboxClassName,
      !showCheckbox && styles.hideCheckbox
    ),
    checkedClassName: intentTypeSecondary
      ? styles.checkedClassNameSecondary
      : styles.checkedClassName,
    labelClassName: intentTypeSecondary
      ? styles.labelClassNameSecondary
      : styles.labelClassName
  };

  return (
    <Checkbox
      data-role={dataRole && `${dataRole}-${value}`}
      key={`${title}-${value}`}
      label={title}
      checked={isActive}
      iconElement={iconElement}
      size={size === 'xs' ? 's' : size}
      disabled={disabled}
      onChange={onCheckboxChange}
      className={clsx(
        styles.option,
        styles[size],
        (styles as Record<string, string>)[intentType],
        className
      )}
      truncateText={true}
      classNames={classNames}
    />
  );
};
