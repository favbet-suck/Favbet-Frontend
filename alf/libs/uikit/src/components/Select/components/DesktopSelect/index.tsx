import {
  ChangeEvent,
  cloneElement,
  FC,
  useCallback,
  useMemo,
  useRef,
  useState
} from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { Popover } from '../../../Popover';
import { DesktopSelectProps, Option } from '../../types';
import { SelectContent } from './components/SelectContent';
import { SelectTrigger } from './components/SelectTrigger';

import styles from './index.module.css';

export const DesktopSelect: FC<DesktopSelectProps> = ({
  options,
  onChange = noop,
  onBlur = noop,
  value,
  disabled,
  placeholder,
  size,
  arrowSize,
  intent,
  className,
  style,
  CustomTrigger,
  CustomContent,
  'data-role': dataRole,
  haveToCloseOutsideClick,
  additionSelectContentStyle = '',
  additionalPopoverStyle = '',
  wrapperPopoverStyle = '',
  additionSelectTitleStyle = '',
  additionSelectOptionStyle = {},
  additionSelectStyles = {},
  alwaysShowDropdownIcon = false,
  intentType,
  selectType,
  noPlaceholderColor,
  hasIcon,
  hasCheck,
  hasSearch,
  emptyText,
  showDropdownIconWhenOnlyOneOption,
  disableDropdownWhenOnlyOneOption,
  disableInputAutoClean,
  isExpandable,
  isOpenExternal,
  setIsOpenExternal,
  bottomElement = null,
  iconDropDownName,
  contentSize,
  isCustomLanguageSelect = false,
  contentAfter,
  dataTestId,
  inputClassName,
  renderContentInPortal
}) => {
  const [searchValue, setSearchValue] = useState('');
  const [selectedItem, setSelectedItem] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredList = useMemo(
    () =>
      options?.filter((item) =>
        item?.title?.toLowerCase().startsWith(searchValue.toLowerCase())
      ),
    [options, searchValue]
  );

  const list = searchValue ? filteredList : options;
  const titleOption = useMemo(
    () =>
      options.find((o) => o?.value?.toString() === value?.toString()) || {
        title: ''
      },
    [value, options]
  );

  const isDisabled =
    (disableDropdownWhenOnlyOneOption && list.length === 1) || disabled;
  const [isOpenLocal, setIsOpenLocal] = useState(false);
  const isOpen = isOpenExternal ?? isOpenLocal;
  const setIsOpen = setIsOpenExternal ?? setIsOpenLocal;

  const handleOpen = useCallback(
    (open: boolean) => {
      if (!open) {
        setSelectedItem(-1);
      }
      setSearchValue('');
      if (!isDisabled) {
        setIsOpen(open);
      }
    },
    [isDisabled, setIsOpen]
  );

  const onSearchValueChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (disableInputAutoClean) {
        onChange({ value: e.target.value });
      }
      setSearchValue(e.target.value);
      setSelectedItem(-1);
    },
    []
  );

  const onClick = useCallback(
    (option: Option) => {
      onChange({ value: option.value });
      onBlur();
      setSearchValue('');
      setSelectedItem(-1);
    },
    [onChange, onBlur]
  );

  const props = {
    value,
    titleOption,
    disabled: isDisabled,
    intent,
    placeholder,
    isOpen,
    setIsOpen,
    size,
    arrowSize,
    selectType,
    intentType,
    noPlaceholderColor,
    additionSelectStyles,
    hasIcon,
    hasSearch,
    searchValue,
    onSearchValueChange,
    inputRef,
    showDropdownIconWhenOnlyOneOption,
    options: list,
    iconDropDownName,
    isCustomLanguageSelect,
    alwaysShowDropdownIcon,
    inputClassName,
    'data-role': dataRole
  };

  return (
    <div
      className={clsx([className, styles.general])}
      style={style}
      data-role={dataRole}
    >
      <Popover
        trigger={
          CustomTrigger ? (
            cloneElement(CustomTrigger, props)
          ) : (
            <SelectTrigger
              {...props}
              keepValueDisplay={disableInputAutoClean}
              onBlur={onBlur}
            />
          )
        }
        content={
          CustomContent ? (
            cloneElement(CustomContent, props)
          ) : (
            <SelectContent
              options={list}
              onClick={onClick}
              size={contentSize || size}
              value={value}
              additionSelectContentStyle={additionSelectContentStyle}
              additionSelectTitleStyle={additionSelectTitleStyle}
              additionSelectOptionStyle={additionSelectOptionStyle}
              intentType={intentType}
              selectType={selectType}
              hasIcon={hasIcon}
              hasCheck={hasCheck}
              emptyText={emptyText}
              searchValue={searchValue}
              setSearchValue={setSearchValue}
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              inputRef={inputRef}
              selectedItem={selectedItem}
              setSelectedItem={setSelectedItem}
              isCustomLanguageSelect={isCustomLanguageSelect}
              dataTestId={dataTestId}
              data-role={`${dataRole}-base-list`}
            />
          )
        }
        classNames={{
          contentClass: clsx([styles.contentClass, additionalPopoverStyle]),
          wrapperClass: wrapperPopoverStyle
        }}
        haveToCloseOutsideClick={haveToCloseOutsideClick}
        setIsOpenExternal={handleOpen}
        isOpenExternal={isOpen}
        isExpandable={isExpandable}
        data-role={dataRole}
        dataTestId={dataTestId}
        renderContentInPortal={renderContentInPortal}
      />
      {bottomElement}
      {contentAfter}
    </div>
  );
};
