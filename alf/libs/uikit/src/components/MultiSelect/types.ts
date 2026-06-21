import {
  ChangeEventHandler,
  CSSProperties,
  ReactElement,
  RefObject
} from 'react';
import { IntentType } from '../Select/types';

export type TriggerKind = 'count' | 'chips';

export type MultiSelectSize = 'xs' | 's' | 'm';

export type MultiSelectIntent = 'error' | 'success' | 'default';

export interface BaseOption {
  value: string;
  title: string;
  disabled?: boolean;
  iconElement?: ReactElement;
}

type GroupByOption<G extends PropertyKey = string> = {
  [Property in G]: string;
};

type GenericUnknownOption = {
  [key: string]: unknown;
};

export type Option<G extends PropertyKey = string> = BaseOption &
  GroupByOption<G> &
  GenericUnknownOption;

export type InnerOption<G extends PropertyKey = string> = Option<G> & {
  hidden?: boolean;
};

export interface ClassNames {
  trigger?: string;
  content?: string;
  groupContentRow?: string;
}

type Translate = (key: string) => string;

export type OnChange = (newValue: { value: string[] }) => void;

export type MultiSelectProps = Readonly<{
  t: Translate;
  options?: Option[];
  groupBy?: string;
  groupsData?: Record<string, { title: string; iconElement?: ReactElement }>;
  value?: string[];
  /** mandatory since control doesn't hold any value state - it's intended to be controlled from outside */
  onChange: OnChange;
  disabled?: boolean;
  /** when nothing is selected & for inline search field (in trigger) */
  placeholder?: string;
  /** placeholder for search field below trigger (in content) */
  searchPlaceholder?: string;
  /** when something is selected */
  title?: string;
  /** use `isDesktopDevice` instead of `isDesktop` from DeviceStore */
  isDesktop: boolean;
  kind?: TriggerKind;
  size?: MultiSelectSize;
  intent?: MultiSelectIntent;
  hasSearch?: boolean;
  isInlineSearch?: boolean;
  style?: CSSProperties;
  className?: string;
  classNames?: ClassNames;
  customTrigger?: ReactElement;
  showSelectAll?: boolean;
  'data-role'?: string;
  haveToCloseOutsideClick?: boolean;
  intentType?: IntentType;
  isExpandable?: boolean;
  isOpenExternal?: boolean;
  setIsOpenExternal?: (isOpen: boolean) => void;
}>;

export type MultiSelectCommonProps = Readonly<{
  t: Translate;
  options: Option[];
  groupBy?: string;
  groupsData?: Record<string, { title: string; iconElement?: ReactElement }>;
  value: string[];
  onChange: OnChange;
  disabled: boolean;
  placeholder?: string;
  searchPlaceholder: string;
  title?: string;
  kind: TriggerKind;
  size: MultiSelectSize;
  intent: MultiSelectIntent;
  hasSearch: boolean;
  isInlineSearch: boolean;
  style?: CSSProperties;
  className?: string;
  classNames?: ClassNames;
  customTrigger?: ReactElement;
  showSelectAll: boolean;
  'data-role'?: string;
  intentType: IntentType;
  isExpandable: boolean;
  isOpenExternal?: boolean;
  setIsOpenExternal?: (isOpen: boolean) => void;
}>;

export type MultiSelectDesktopProps = MultiSelectCommonProps &
  Readonly<{
    haveToCloseOutsideClick: boolean;
  }>;

export type MultiSelectMobileProps = MultiSelectCommonProps;

export type MultiSelectTriggerProps = Readonly<{
  options?: Option[];
  value: string[];
  disabled: boolean;
  placeholder?: string;
  title?: string;
  size: MultiSelectSize;
  intent: MultiSelectIntent;
  hasSearch?: boolean;
  isInlineSearch?: boolean;
  searchValue?: string;
  onSearchValueChange?: ChangeEventHandler<HTMLInputElement>;
  className?: string;
  intentType: IntentType;
  isOpen?: boolean;
  alwaysShowDropdownIcon?: boolean;
}>;

export type MultiSelectContentProps = Readonly<{
  t: Translate;
  options: InnerOption[];
  groupBy?: string;
  groupsData?: Record<string, { title: string; iconElement?: ReactElement }>;
  value: string[];
  onChange: OnChange;
  searchPlaceholder: string;
  size: MultiSelectSize;
  hasSearch: boolean;
  isInlineSearch: boolean;
  searchValue: string;
  onSearchValueChange: ChangeEventHandler<HTMLInputElement>;
  className?: string;
  classNames?: ClassNames;
  showSelectAll: boolean;
  'data-role'?: string;
  intentType: IntentType;
}>;

export type SearchRowProps = Readonly<{
  searchValue: string;
  onSearchValueChange: ChangeEventHandler<HTMLInputElement>;
  placeholder?: string;
  size: MultiSelectSize;
  disabled?: boolean;
  className?: string;
  contentRef?: RefObject<HTMLElement | null>;
}>;

export type OnContentRowChange = (value: string, checked: boolean) => void;

export type ContentRowProps = Readonly<{
  value: string;
  title: string;
  iconElement?: ReactElement;
  isActive?: boolean;
  disabled?: boolean;
  onChange?: OnContentRowChange;
  size: MultiSelectSize;
  intentType: IntentType;
  showCheckbox?: boolean;
  className?: string;
  'data-role'?: string;
}>;

type ContentInnerCommonProps = Readonly<{
  options: InnerOption[];
  value: string[];
  onRowSelect: (value: string, isSelected: boolean) => void;
  size: MultiSelectSize;
  className?: string;
  'data-role'?: string;
  intentType: IntentType;
}>;

export type ContentRowsProps = ContentInnerCommonProps;

export type GroupsData = Readonly<{
  [key: string]: {
    title?: string;
    iconElement?: ReactElement;
  };
}>;

export type ContentGroupsProps<G extends PropertyKey = string> =
  ContentInnerCommonProps &
    Readonly<{
      options: InnerOption<G>[];
      groupBy: G;
      groupsData?: GroupsData;
      classNames?: ClassNames;
    }>;

export type GroupHeaderProps = Readonly<{
  title?: string;
  iconElement?: ReactElement;
  size: MultiSelectSize;
}>;
