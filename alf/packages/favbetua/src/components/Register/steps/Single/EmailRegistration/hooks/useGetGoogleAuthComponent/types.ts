import { ReactElement } from 'react';
import { authViaSocialTypes } from '@namespace/user';

export type ResponseAccountBlockedError =
  authViaSocialTypes.ResponseAccountBlockedError;

type FormMethods = {
  clearErrors: () => void;
  trigger: (fields: string[]) => Promise<boolean>;
  setFormErrors: (args: {
    errors: Array<{
      key: string;
      error: boolean;
      message: string | ReactElement;
    }>;
    setError: (name: string, error: unknown) => void;
  }) => void;
  setError: (name: string, error: unknown) => void;
};

type LoginParams = {
  nextPage: string;
  withAutoLogin: boolean;
  withAmplitudeAnalytics: boolean;
};

export type GoogleAuthData = {
  newReg?: boolean;
};

export type GetGoogleAuthComponentArgs = {
  formMethods: FormMethods;
  login: (arg: LoginParams) => void;
  isRegistration?: boolean;
  onSuccessError?: (arg?: unknown) => void;
  onSuccess?: (arg?: GoogleAuthData) => void;
  onError?: (arg: authViaSocialTypes.Response[]) => void;
  loginParams?: Record<string, unknown>;
};

export type ErrorHandler = (error: authViaSocialTypes.Response) => void;

export type GetGoogleAuthComponentReturn = {
  type: string;
  'data-role': string;
  isRegistration: boolean;
  onSuccess: (data: GoogleAuthData) => Promise<void>;
  onValidate: () => Promise<boolean>;
  onError: ErrorHandler;
};
