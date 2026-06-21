import {
  ErrorHandler,
  GoogleAuthData
} from '../../Single/hooks/useGetGoogleAuthComponent/types';

export type AuthViaSocialParams = {
  onSuccess: (data: GoogleAuthData) => Promise<void>;
  onValidate: (...args: unknown[]) => Promise<boolean>;
  onError: ErrorHandler;
  formProps?: { [key: string]: unknown };
  className?: string;
  isRegistration?: boolean;
  'data-role'?: string;
};
