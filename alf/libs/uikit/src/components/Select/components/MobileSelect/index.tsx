import { FC } from 'react';
import clsx from 'clsx';
import { kebabCase, keyBy } from 'lodash-es';
import { Icon } from '@namespace/icons2';
import { eventHandlerWrapper } from '../../../../utils/eventHandlerWrapper';
import { MobileSelectProps } from '../../types';

import styles from './index.module.css';

export const MobileSelect: FC<MobileSelectProps> = ({
  options,
  onChange,
  onBlur = () => {},
  value,
  style,
  disabled,
  placeholder,
  size = 'xs',
  arrowSize,
  iconDropDownName = 'icons/general/nav/dropdown_down',
  intent,
  className,
  'data-role': dataRole,
  mobileSelectStyle = '',
  intentType,
  showDropdownIconWhenOnlyOneOption,
  disableDropdownWhenOnlyOneOption,
  isCustomLanguageSelect,
  bottomElement = null,
  contentAfter,
  isShowIconInside = false
}) => {
  const isSingleOption = options.length === 1;
  const shouldDisable =
    disabled || (disableDropdownWhenOnlyOneOption && isSingleOption);
  const showIcon =
    (showDropdownIconWhenOnlyOneOption && isSingleOption) || options.length > 1;

  const optionsByValue = keyBy(options, 'value');

  const optionIcon = value && optionsByValue[value]?.iconElement;

  return (
    <div
      style={style}
      data-role={dataRole}
      className={clsx([
        styles.mobileWrapper,
        styles[size],
        intent && styles[intent],
        shouldDisable && styles.disabled,
        (placeholder || !value) && shouldDisable && styles.placeholder,
        className
      ])}
    >
      <div className={styles.selectWrapper}>
        {!!optionIcon && (
          <div
            className={clsx([
              styles.iconElement,
              { [styles.iconElementInside]: isShowIconInside }
            ])}
          >
            {!isCustomLanguageSelect && optionIcon}
          </div>
        )}
        <select
          value={value || ''}
          className={clsx([
            styles.select,
            mobileSelectStyle,
            { [styles[intentType as string]]: intentType },
            { [styles.withIcon]: isShowIconInside && optionIcon }
          ])}
          onChange={eventHandlerWrapper(onChange, options)}
          onBlur={eventHandlerWrapper(onBlur, options)}
          disabled={disabled}
        >
          {placeholder && !value && (
            <option value="" disabled={true}>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              value={option.value}
              data-role={`option-${kebabCase(option['data-role'] || option.value?.toString())}`}
              key={`${option.value}-${option.title}`}
              dangerouslySetInnerHTML={{
                __html: option.title
              }}
              disabled={option.isDisabled}
            />
          ))}
        </select>
        <div
          className={clsx([
            styles.iconElementRTL,
            { [styles.iconElementInsideRTL]: isShowIconInside }
          ])}
        >
          {!isCustomLanguageSelect && optionIcon}
        </div>
        {showIcon && (
          <Icon
            name={iconDropDownName}
            className={clsx(
              styles.icon,
              intentType ? styles[intentType] : undefined,
              disabled && styles.disabled,
              contentAfter && styles.extraSpace
            )}
            size={arrowSize || size}
          />
        )}
        {bottomElement}
      </div>
      {contentAfter}
    </div>
  );
};
