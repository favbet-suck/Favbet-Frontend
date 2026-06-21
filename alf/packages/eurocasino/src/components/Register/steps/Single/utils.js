import { EMAIL_DUPLICATION_ERROR_CODE, ERROR_CODES } from './constants';

export const shouldRedirectToEmailUpdate = (errors) => {
  const emailError = errors.find?.((i) => i.key === 'email');
  return emailError?.errorCode === EMAIL_DUPLICATION_ERROR_CODE;
};

export const shouldRedirectToPasswordRecovery = (errors) => {
  const phoneError = errors.find?.(
    (i) => i.key === 'phoneNumber' || i.key === 'phone'
  );
  return ERROR_CODES.DUPLICATE_PHONE.has(phoneError?.errorCode);
};

export const numberWithoutCode = (v) => v.number.replace(v.code, '');

export const makePhoneValidatorCacheKey = ({ number = '' }) => number;
