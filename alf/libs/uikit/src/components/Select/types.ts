import {
  ChangeEvent,
  CSSProperties,
  ReactElement,
  ReactNode,
  Ref
} from 'react';
import { COLOR_SCHEME, INTENT, SELECT_TYPE } from '../../constants';

export interface Option {
  value: string | number;
  title: string;
  label?: string;
  iconElement?: ReactNode;
  hasNtf?: boolean;
  ntf?: string;
  'data-role'?: string;
  isDisabled?: boolean;
}

interface AdditionalStyles {
  triggerContentClass?: string;
  triggerContentTitleClass?: string;
  arrowColor?: string;
  triggerContentClassActive?: string;
  errorBorderClass?: string;
}

export interface TitleOption {
  title?: string;
  iconElement?: ReactNode;
  ntf?: string;
}

export type IntentType = (typeof COLOR_SCHEME)[keyof typeof COLOR_SCHEME];
export type Intent = (typeof INTENT)[keyof typeof INTENT];
export type SelectOnChangeDataType = { value: string | number | null };
export type SelectContentSize = 'xs' | 's' | 'm';
export type SelectSize = 'xs' | 's' | 'm';
export type SelectArrowSize = 'xs' | 's' | 'm';

// Common types for DesktopSelectProps, SelectTriggerProps, MobileSelectProps та SelectProps
interface SharedSelectProps {
  options?: Option[];
  placeholder?: string;
  disabled?: boolean;
  value?: Option['value'];
  label?: string;
  intent?: Intent;
  size?: SelectSize;
  arrowSize?: SelectArrowSize;
  intentType?: IntentType;
  selectType?: typeof SELECT_TYPE.ADDITIONAL;
  noPlaceholderColor?: boolean;
  hasSearch?: boolean;
  iconDropDownName?: string;
  additionSelectStyles?: AdditionalStyles;
  showDropdownIconWhenOnlyOneOption?: boolean;
  disableDropdownWhenOnlyOneOption?: boolean;
  isCustomLanguageSelect?: boolean;
  bottomElement?: ReactNode;
  contentAfter?: ReactNode;
  className?: string;
  CustomTrigger?: ReactElement;
  CustomContent?: ReactElement;
  contentSize?: SelectContentSize;
  style?: CSSProperties;
  emptyText?: string;
  'data-role'?: string;
  hasCheck?: boolean;
  haveToCloseOutsideClick?: boolean;
  hasIcon?: boolean;
  isDisabledBottomElement?: boolean;
}

export interface SelectTriggerProps extends SharedSelectProps {
  titleOption?: TitleOption;
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
  isInlineSearch?: boolean;
  searchValue?: string;
  onSearchValueChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  inputRef?: Ref<HTMLInputElement>;
  alwaysShowDropdownIcon?: boolean;
  onClick?: (option: Option) => void;
  isRegularHover?: boolean;
  keepValueDisplay?: boolean;
  onBlur?: (e: unknown) => void;
  inputClassName?: string;
}

export interface DesktopSelectProps extends SharedSelectProps {
  options: Option[];
  onBlur?: () => void;
  onChange: (newValue: SelectOnChangeDataType) => void;
  additionSelectContentStyle?: string;
  additionalPopoverStyle?: string;
  wrapperPopoverStyle?: string;
  additionSelectTitleStyle?: string;
  additionSelectOptionStyle?: Record<string, string>;
  isExpandable?: boolean;
  isOpenExternal?: boolean;
  setIsOpenExternal?: (isOpen: boolean) => void;
  isRegularHover?: boolean;
  dataTestId?: string;
  alwaysShowDropdownIcon?: boolean;
  disableInputAutoClean?: boolean;
  inputClassName?: string;
  renderContentInPortal?: boolean;
}

export interface MobileSelectProps extends SharedSelectProps {
  options: Option[];
  onBlur?: (data: { value: string | number | null }) => void;
  onChange: (data: SelectOnChangeDataType) => void;
  mobileSelectStyle?: string;
  isShowIconInside?: boolean;
}

export interface SelectProps extends SharedSelectProps {
  options?: Option[];
  onBlur?: () => void;
  onChange?: (data: SelectOnChangeDataType) => void;
  isDesktop?: boolean;
  hasDesktopSelect?: boolean;
  isExpandable?: boolean;
  isOpenExternal?: boolean;
  setIsOpenExternal?: (isOpen: boolean) => void;
  additionSelectContentStyle?: string;
  additionalPopoverStyle?: string;
  additionalMobileSelectStyle?: string;
  additionSelectTitleStyle?: string;
  additionSelectOptionStyle?: Record<string, string>;
  name?: string;
  isShowIconInside?: boolean;
}
