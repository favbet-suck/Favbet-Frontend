import { SELF_EXCLUSION_FORM_TYPE } from '../../constants';
import { IS_LIMIT_DEFAULT } from './constants';

export interface SelfExclusionLimits {
  activeSince: string;
  activeTill: string;
  period: string;
  advertising: boolean;
  isEnabled: boolean;
  reason: string;
}

export interface SelfExclusionData {
  [IS_LIMIT_DEFAULT]?: boolean;
  state?: string;
  isEnabled: boolean;
  period: string | number;
  reason: string;
  advertising: boolean;
  activeSince: string | number;
  activeTill: string | number;
  activeSinceDelta?: string | number;
}

type Option = {
  label: string;
  value: string;
  disabled: boolean;
};

export type FormField = {
  type: string;
  name: string;
  size?: string;
  label: string;
  direction?: string;
  elements?: Option[];
  wrap?: boolean;
  placeholder?: string;
  validationTypes?: string[];
  options?: { value: string; name: string }[];
  classNames?: {
    labelClassName: string;
  };
  disabled?: boolean;
};

export interface SelfExclusionFormData extends SelfExclusionData {
  excludeFromMaillists: boolean;
}

export type SelfExclusionFormType =
  | (typeof SELF_EXCLUSION_FORM_TYPE)[keyof typeof SELF_EXCLUSION_FORM_TYPE]
  | undefined;
