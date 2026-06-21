import { HaveAnAccount } from '@namespace/auth';
import { AuthViaSocial } from '../AuthViaSocial';

export const REGISTER_COMPONENTS_TYPES = {
  LOG_IN_SUGGESTION: 'login-suggestion',
  AUTH_VIA_SOCIAL: 'auth-via-social'
};

export const registerComponentsMap = {
  [REGISTER_COMPONENTS_TYPES.LOG_IN_SUGGESTION]: HaveAnAccount,
  [REGISTER_COMPONENTS_TYPES.AUTH_VIA_SOCIAL]: AuthViaSocial
};
