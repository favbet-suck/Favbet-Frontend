type Preset = {
  requestValue: number;
  displayKey: string;
  displayKeyWeb: string;
};

export type LimitConfig = {
  defaultValue: number;
  customValue: {
    min: number;
    max: number;
  };
  presets: Preset[];
};

export type Configuration = {
  default: boolean;
  requestValue: number;
  titleKeyWeb: string;
  titleKey: string;
  depositLimit: LimitConfig;
  durationLimit: LimitConfig;
};

type Option = {
  title: string;
  value: number | string;
};

export type OptionsState = {
  limit: Option[];
  duration: Option[];
};

export type Options = {
  period: Option[];
  limit: Option[];
  duration: Option[];
};

type DefaultConfig = {
  depositLimit: Partial<LimitConfig>;
  durationLimit: Partial<LimitConfig>;
};

export type UseLimitPresetsReturn = {
  defaultConfig: DefaultConfig;
  options: Options;
};

export type ActivityDepositLimit = {
  amount: string | number;
  period: string | number;
};
