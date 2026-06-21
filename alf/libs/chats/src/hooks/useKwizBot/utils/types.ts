export type InitParams = {
  language_code?: string;
  bot_id?: string;
  params_from_site: Record<string, unknown>;
  title?: string;
  subtitle?: string;
  colors?: Record<string, string>;
  titleImageUrl?: string;
  botAvatarImageUrl?: string;
  open_on_msg: boolean;
  btn_restart_enabled: boolean;
  recognize_user_meta: boolean;
  v2_value?: boolean;
  displayMode?: 'frame';
  hide_powered_by?: boolean;
};

export type CreateInitParamsOptions = {
  language?: string;
  title?: string;
  subtitle?: string;
  additionalParams?: Record<string, unknown>;
  botId?: string;
  v2Value?: boolean;
  colors?: Record<string, string>;
  titleImageUrl?: string;
  botAvatarImageUrl?: string;
  recognizeUserMeta?: boolean;
  displayMode?: 'frame';
  hidePoweredBy?: boolean;
};

export type InjectCustomWidgetStyleOptions = {
  alwaysLTR?: boolean;
  isRoundedTitleImage?: boolean;
};

export type KwizUser = {
  id?: number | string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  isVipUser?: boolean;
  vipStatus?: string[];
  accountStatuses?: {
    isExVip?: boolean;
  };
};

export type InjectWidgetScriptOptions = {
  language?: string;
  title?: string;
  subtitle?: string;
  onReady?: () => void;
  user?: KwizUser;
  script?: string;
  botId?: string;
  v2Value?: boolean;
  colors?: Record<string, string>;
  titleImageUrl?: string;
  botAvatarImageUrl?: string;
  recognizeUserMeta?: boolean;
  isNativeApp?: boolean;
  allowedVipClientGroups?: string[];
  hidePoweredBy?: boolean;
};

export type KwizInjectorOptions = {
  language?: string;
  title?: string;
  subtitle?: string;
  user?: KwizUser;
  script?: string;
  botId?: string;
  v2Value?: boolean;
  colors?: Record<string, string>;
  alwaysLTR?: boolean;
  isRoundedTitleImage?: boolean;
  titleImageUrl?: string;
  botAvatarImageUrl?: string;
  recognizeUserMeta?: boolean;
  isNativeApp?: boolean;
  allowedVipClientGroups?: string[];
  hidePoweredBy?: boolean;
};
