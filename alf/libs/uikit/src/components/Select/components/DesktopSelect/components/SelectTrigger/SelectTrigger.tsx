import { FC, useEffect } from 'react';
import clsx from 'clsx';
import { Icon } from '@namespace/icons2';
import { COLOR_SCHEME } from '../../../../../../constants';
import { AText } from '../../../../../AText';
import { Box } from '../../../../../Box';
import { Input } from '../../../../../Input';
import { SelectTriggerProps } from '../../../../types';
import { getPlaceholder } from './utils/getPlaceHolder';

import styles from './index.module.css';

const isEmptyValue = (value: unknown) => value == null || value === '';

export const SelectTrigger: FC<SelectTriggerProps> = ({
  value,
  titleOption,
  className = '',
  inputClassName = '',
  disabled,
  placeholder,
  isOpen,
  setIsOpen,
  intent,
  size = 'xs',
  additionSelectStyles = {},
  arrowSize,
  intentType,
  selectType,
  noPlaceholderColor = false,
  hasSearch = false,
  isInlineSearch = true,
  searchValue,
  onSearchValueChange,
  inputRef,
  showDropdownIconWhenOnlyOneOption,
  alwaysShowDropdownIcon,
  options,
  iconDropDownName = 'icons/general/nav/dropdown_down',
  keepValueDisplay = false,
  onBlur,
  'data-role': dataRole
}) => {
  useEffect(() => {
    if (searchValue && !isOpen) {
      setIsOpen?.(true);
    }
  }, [isOpen, searchValue, setIsOpen]);

  const isDefaultTitleColor = noPlaceholderColor || !isEmptyValue(value);
  let color = isDefaultTitleColor ? 'input_txt' : 'input_txt_placeholder';
  if (intentType === COLOR_SCHEME.SECONDARY) {
    color = isDefaultTitleColor ? 'input_02_txt' : 'input_02_txt_placeholder';
  }

  const {
    triggerContentTitleClass,
    arrowColor,
    triggerContentClass,
    errorBorderClass
  } = additionSelectStyles;

  return (
    <Box
      align="center"
      className={clsx([
        styles.root,
        intentType && styles[intentType],
        styles[size],
        intent && styles[intent],
        selectType && styles[selectType],
        disabled && styles.disabled,
        isOpen && hasSearch && styles.focusInput,
        isInlineSearch && styles.searchInput,
        className,
        triggerContentClass,
        isOpen && styles.activeSelect,
        intent === 'error' && errorBorderClass
      ])}
      data-role={dataRole ? `${dataRole}-select-trigger` : ''}
    >
      {titleOption?.iconElement}
      {hasSearch && isInlineSearch ? (
        <Input
          data-role={dataRole}
          type="text"
          intent="ghost"
          inputRef={inputRef}
          onChange={onSearchValueChange}
          onBlur={(e) => {
            if (!keepValueDisplay) {
              return;
            }

            onBlur?.(e);
          }}
          value={searchValue}
          placeholder={getPlaceholder({
            keepValueDisplay,
            value,
            titleOption,
            defaultValue: placeholder
          })}
          maxLength={50}
          min={0}
          size={size}
          disabled={disabled}
          className={inputClassName}
        />
      ) : (
        <AText
          className={triggerContentTitleClass}
          breed="R"
          size={size === 'm' ? 'l' : 'm'}
          overflow="ellipsis"
          color={titleOption?.ntf ? 'input_error_txt' : color}
          dangerouslySetInnerHTML={{
            __html:
              (titleOption?.ntf
                ? `${titleOption.title} ${titleOption.ntf}`
                : titleOption?.title) || placeholder
          }}
        />
      )}
      {((showDropdownIconWhenOnlyOneOption && options?.length === 1) ||
        (options?.length ?? 0) > 1 ||
        alwaysShowDropdownIcon) && (
        <Icon
          data-role={dataRole}
          name={iconDropDownName}
          className={clsx([
            styles.icon,
            intentType && styles[intentType],
            isOpen && styles.openedIcon,
            arrowColor
          ])}
          size={arrowSize || size}
        />
      )}
    </Box>
  );
};
