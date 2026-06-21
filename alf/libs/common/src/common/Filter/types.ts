import type { ComponentType, ReactNode } from 'react';
import type { DateSelectArrowConfig } from '../DateSelect/types';
import type { FilterData } from './store/types';
import { FILTER_URL_USE_TYPE } from './constants';

export type FilterOption = {
  label: string;
  value: string;
  iconElement?: ReactNode;
};

export type ComponentExternalProps = {
  [key: string]: unknown;
};

type ComponentInternalProps = {
  label: string;
  currentFilterData: FilterData;
  arrowConfig?: DateSelectArrowConfig;
  cancelLabel?: string;
  options: FilterOption[];
  onChange: (val: { [key: string]: string }, isPreformatted?: boolean) => void;
  disabled: boolean;
  value: string;
  isDesktop: boolean;
  selectClassName?: string;
  'data-role'?: string;
};

export type FilterComponentProps = ComponentInternalProps &
  ComponentExternalProps;

export type FilterConfigItem = {
  key: string;
  label: string;
  options: FilterOption[];
  defaultValue?: FilterOption['value'];
  disabled?: boolean;
  Component?: ComponentType<FilterComponentProps>;
  componentProps?: ComponentExternalProps;
  selectClassName?: string;
  automationTestsClassName?: string;
};

export type FilterConfig = FilterConfigItem[];

export type UpdateUrlBy =
  (typeof FILTER_URL_USE_TYPE)[keyof typeof FILTER_URL_USE_TYPE];
