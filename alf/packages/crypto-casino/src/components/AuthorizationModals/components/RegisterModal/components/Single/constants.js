import { AuthViaSocial } from '../../../../../AuthViaSocial';
import { BonusSelectWelcomePack } from '../BonusSelectWelcomePack';
import { PromoCodeField } from '../PromoCodeField';

export const SIGN_UP_COMPONENTS_TYPE = {
  PROMO_CODE: 'promo-code',
  AUTH_VIA_SOCIAL: 'auth-via-social',
  BONUS_SELECT: 'bonus-select'
};

export const signUpComponentsMap = {
  [SIGN_UP_COMPONENTS_TYPE.PROMO_CODE]: PromoCodeField,
  [SIGN_UP_COMPONENTS_TYPE.AUTH_VIA_SOCIAL]: AuthViaSocial,
  [SIGN_UP_COMPONENTS_TYPE.BONUS_SELECT]: BonusSelectWelcomePack
};

export const FORM_FIELDS = {
  PASSWORD: 'password',
  EMAIL: 'email'
};
