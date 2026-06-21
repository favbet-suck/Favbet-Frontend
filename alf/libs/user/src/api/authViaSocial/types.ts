import { Response as CommonResponse } from '@namespace/helpers';

export const Status = {
  success: 'success',
  error: 'error'
} as const;
export type Status = (typeof Status)[keyof typeof Status];

export const AuthType = {
  SIGN_IN: 'sign_in',
  SIGN_UP: 'registration'
} as const;
export type AuthType = (typeof AuthType)[keyof typeof AuthType];

export const Type = {
  GOOGLE: 'google',
  FACEBOOK: 'facebook'
} as const;
export type Type = (typeof Type)[keyof typeof Type];

export const ResponseMessage = {
  accountBlocked: 'Account blocked',
  userNotFound: 'User not found'
} as const;
export type ResponseMessage =
  (typeof ResponseMessage)[keyof typeof ResponseMessage];

export const ErrorCode = {
  accountBlocked: 'pds_1415',
  userNotFound: 'pds_1024'
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];

export type AuthViaSocialParams = {
  authType: AuthType;
  token: string;
  type?: Type;
  welcomePackId?: number;
};

export type Body = {
  type?: AuthType;
  sn: Type;
  snToken: string;
};

export type ResponseSuccess = {
  status: typeof Status.success;
  data: {
    newReg: boolean;
  };
};
export type ResponseAccountBlockedErrorData = {
  blockCode: string;
  mainAccountEmail?: string;
};
export type ResponseAccountBlockedError = {
  status: typeof Status.error;
  errorCode: typeof ErrorCode.accountBlocked;
  message: typeof ResponseMessage.accountBlocked;
  data: ResponseAccountBlockedErrorData;
};

export type ResponseUserNotFoundError = {
  status: typeof Status.error;
  errorCode: typeof ErrorCode.userNotFound;
  message: typeof ResponseMessage.userNotFound;
};

export type Response =
  | (Omit<CommonResponse, 'errorCode'> & {
      errorCode: number | string;
    })
  | ResponseAccountBlockedError;

export type AuthViaSocialReturn = Promise<
  ResponseSuccess | ResponseAccountBlockedError | ResponseUserNotFoundError
>;
