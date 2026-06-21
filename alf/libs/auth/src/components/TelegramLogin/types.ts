export type AuthCallbackOptions = {
  bot_id: string;
  lang?: string;
};

export type AuthCallbackData = {
  auth_date: number;
  first_name: string;
  hash: string;
  id: number;
  last_name: string;
  username: string;
};

export type AuthCallback = (dataOrFalse: AuthCallbackData | false) => void;
