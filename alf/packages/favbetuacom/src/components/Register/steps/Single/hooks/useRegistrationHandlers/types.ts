import { Response as CommonResponse } from '@namespace/helpers';

export type Response = Omit<CommonResponse, 'errorCode'> & {
  errorCode: number | string;
};

export type UseRegistrationHandlersParams = {
  defaultCountryCode: string;
  login: (args: { nextPage: string; withAutoLogin: boolean }) => void;
  onError: (error: Response[]) => void;
  resetEmailPasswordFieldsHandler?: () => void;
};

type RegistrationFields = {
  email: string;
  password: string;
  country?: string;
  promo?: string;
};

export type SuccessParams = {
  fields?: RegistrationFields;
  userId?: number;
};

export type SuccessLoggingParams = {
  fields?: RegistrationFields;
  userId?: number;
};
