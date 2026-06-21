export type FreshChatUserData = {
  externalId?: string;
  firstName?: string;
  email?: string;
  isVip?: boolean;
  phoneCode?: string;
  phoneNumber?: string;
  vipStatus?: string;
};

export type FreshChatUserDataResponse = {
  data?: FreshChatUserData;
};
