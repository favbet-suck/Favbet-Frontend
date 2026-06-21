import type { JSX, ReactElement } from 'react';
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
      message: string | JSX.Element;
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
  onValidationError?: (arg: string) => void;
  loginParams?: Record<string, unknown>;
  isJSX?: boolean;
};

export type ErrorHandler = (error: authViaSocialTypes.Response) => void;

export type GetGoogleAuthJSONComponentReturn = {
  type: string;
  'data-role': string;
  isRegistration: boolean;
  onSuccess: (data: GoogleAuthData) => Promise<void>;
  onValidate: () => Promise<boolean>;
  onError: ErrorHandler;
};

export type GetGoogleAuthComponentReturn =
  | ReactElement
  | GetGoogleAuthJSONComponentReturn;
