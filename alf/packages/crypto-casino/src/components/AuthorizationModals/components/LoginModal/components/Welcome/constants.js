import { HaveAnAccount, RememberMe } from '@namespace/auth';
import { AuthViaSocial } from '../../../../../AuthViaSocial';
import { ForgotPassword } from '../ForgotPassword';

export const LOGIN_DATA_COMPONENTS_TYPE = {
  REMEMBER_ME: 'remember-me-field',
  FORGOT_PASSWORD: 'forgot-password-field',
  REGISTER: 'register-field',
  AUTH_VIA_SOCIAL: 'auth-via-social'
};

export const loginDataComponentsMap = {
  [LOGIN_DATA_COMPONENTS_TYPE.REMEMBER_ME]: RememberMe,
  [LOGIN_DATA_COMPONENTS_TYPE.FORGOT_PASSWORD]: ForgotPassword,
  [LOGIN_DATA_COMPONENTS_TYPE.REGISTER]: HaveAnAccount,
  [LOGIN_DATA_COMPONENTS_TYPE.AUTH_VIA_SOCIAL]: AuthViaSocial
};
