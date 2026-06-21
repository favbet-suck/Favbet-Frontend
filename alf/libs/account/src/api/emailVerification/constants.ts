export const EMAIL_CONFIRM_ERRORS = {
  EMAIL_IN_USE: 'pds_1799',
  TOKEN_NOT_FOUND: 'pds_1801',
  DOMAIN_BLOCKED: 'pds_2000',
  VERIFY_LOCKED: 'pds_1819'
} as const;

export const ERROR_TRANSLATIONS = {
  [EMAIL_CONFIRM_ERRORS.EMAIL_IN_USE]:
    'web.personaloffice.profile.data.emailinuseerror',
  [EMAIL_CONFIRM_ERRORS.DOMAIN_BLOCKED]:
    'web.personaloffice.profile.data.ruemailerror',
  [EMAIL_CONFIRM_ERRORS.VERIFY_LOCKED]:
    'web.personaloffice.profile.data.url.expired',
  [EMAIL_CONFIRM_ERRORS.TOKEN_NOT_FOUND]:
    'web.personaloffice.profile.data.url.expired'
};
