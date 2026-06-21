export interface SelfExclusionLimits {
  activeSince: string;
  activeTill: string;
  period: string;
  advertising: boolean;
  isEnabled: boolean;
  reason: string;
}

export interface SelfExclusionData {
  state?: string;
  isEnabled: boolean;
  period: string | number;
  reason: string;
  advertising: boolean;
  activeSince: string | number;
  activeTill: string | number;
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
  label?: string;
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
