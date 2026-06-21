import { HaveAnAccount } from '@namespace/auth';
import { AuthViaSocial } from '../AuthViaSocial';
import { PromoCode } from './PromoCode';

export const REGISTER_COMPONENTS_TYPES = {
  LOG_IN_SUGGESTION: 'login-suggestion',
  AUTH_VIA_SOCIAL: 'auth-via-social',
  PROMO_CODE: 'promo-code'
};

export const registerComponentsMap = {
  [REGISTER_COMPONENTS_TYPES.LOG_IN_SUGGESTION]: HaveAnAccount,
  [REGISTER_COMPONENTS_TYPES.AUTH_VIA_SOCIAL]: AuthViaSocial,
  [REGISTER_COMPONENTS_TYPES.PROMO_CODE]: PromoCode
};
