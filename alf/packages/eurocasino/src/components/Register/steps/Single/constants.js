export const ERROR_CODES = {
  DUPLICATE_PHONE: new Set(['accounting_error_300', 1820]),
  WRONG_CODE: 'pds_1806',
  BLOCKED: 'pds_1805'
};

export const ERROR_CODES_RECOVERY_BY_EMAIL = {
  pds_1805: 'web.forgotpassword.phone.errorwrongcode',
  pds_1807: 'pds_1807',
  'pds_-24': 'pds_-24',
  'pds_-23': 'pds_-23',
  bff_error_9: 'bff_error_9',
  bff_error_10: 'bff_error_10'
};

export const EMAIL_DUPLICATION_ERROR_CODE = 1599;
export const PHONE_DUPLICATION_ERROR_CODE = 1820;

export const QUICK_REGISTRATION_TYPES = {
  EMAIL: 'email',
  PHONE: 'phone'
};

export const QUICK_REGISTRATION_PHONE_FIELDS = {
  ISO_CODE: 'isoCode',
  CODE: 'code',
  NUMBER: 'number'
};
