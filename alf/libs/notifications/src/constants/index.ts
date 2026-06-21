import { NotificationType } from '../types';

export const DEFAULT_NOTIFICATION_TYPES = {
  INFO: 'info',
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning'
} as const;

export const NOTIFICATION_TYPES = {
  DEFAULT: 'default',
  SESSION_DURATION_NOTICE: 'session-duration-notice',
  REALITYCHECK: 'realityCheck',
  SESSION_EXPIRED: 'sessionExpired',
  SESSION_EXPIRED_POPUP: 'sessionExpiredPopup',
  SUSPENDED_USER: 'suspendedUser',
  ADDICTED_USER: 'addictedUser',
  UNVERIFIED_USER: 'unverifiedUser',
  UNVERIFIED_EMAIL: 'unverifiedEmail',
  IN_HOUSE_JACKPOT_WIN: 'inHouseJackpotWin',
  LUDOMAN_IN_VERIFICATION: 'ludomanInVerification',
  PASSPORT_VERIFICATION: 'passportVerification',
  ADDITIONAL_INFORMATION_UPLOAD_VERIFICATION:
    'additionalInformationUploadVerification',
  ADDITIONAL_INFORMATION_OTHER_VERIFICATION:
    'additionalInformationOtherVerification',
  ADDITIONAL_INFO_REQUESTED: 'additionalInformationRequested',
  VERIFIED_USER: 'verifiedUser',
  NOT_VERIFIED_USER: 'notVerifiedUser',
  MANDATORY_DEPOSIT_LIMIT: 'MANDATORY_DEPOSIT_LIMIT',
  REPEATED_VERIFICATION_REQUIRED: 'repeatedVerificationRequired',
  RG_SOCKET_MESSAGE: 'rgSocketMessage',
  WITHDRAWAL_LIMIT: 'withdrawalLimit',
  DOCUMENTS_UPLOADED: 'docsUploaded',
  BET_LIMIT: 'betLimit',
  DATE_OF_BIRTH: 'dateOfBirth',
  NOTIFICATION_CENTER_CRITICAL_NOTIFICATION:
    'notificationCenterCriticalNotification',
  NOTIFICATION_CENTER_POPUPS_NOTIFICATION:
    'notificationCenterPopupsNotification',
  DEPOSIT_ON_GAME_LAUNCH: 'depositBeforeGameLaunch',
  QUICK_DEPOSIT: 'quickDeposit',
  REGISTER_VIA_SOCIAL_RULES_CONFIRM_NOTIFICATION:
    'registerViaSocialRulesConfirmNotification',
  TRANSACTION_RESULT: 'transactionResult',
  DEPOSIT_RESULT: 'depositResult',
  PWB_BONUSES_NOTIFICATION: 'pwbBonusesNotification',
  CUSTOM_WITHDRAWAL_ERROR: 'customWithdrawalError',
  LIMITS_EXCEEDED: 'limitsExceededNotification'
} as const;

export const MANDATORY_DEPOSIT_LIMIT_SUCCESS_NOTIFICATION_KEY =
  'web.notification.responsiblegambling.limitset';

export const PRIORITIES: Partial<Record<NotificationType, number>> = {
  [NOTIFICATION_TYPES.SESSION_EXPIRED]: 1.1,
  [NOTIFICATION_TYPES.SESSION_EXPIRED_POPUP]: 1.2,
  [NOTIFICATION_TYPES.REALITYCHECK]: 3,
  [NOTIFICATION_TYPES.LUDOMAN_IN_VERIFICATION]: 4,
  [NOTIFICATION_TYPES.ADDICTED_USER]: 4,
  [NOTIFICATION_TYPES.SUSPENDED_USER]: 6,
  [NOTIFICATION_TYPES.UNVERIFIED_USER]: 8.1,
  [NOTIFICATION_TYPES.NOT_VERIFIED_USER]: 8.2,
  [NOTIFICATION_TYPES.ADDITIONAL_INFORMATION_OTHER_VERIFICATION]: 8.3,
  [NOTIFICATION_TYPES.PASSPORT_VERIFICATION]: 8.4,
  [NOTIFICATION_TYPES.ADDITIONAL_INFO_REQUESTED]: 8.5,
  [NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT]: 9,
  [NOTIFICATION_TYPES.NOTIFICATION_CENTER_CRITICAL_NOTIFICATION]: 11,
  [NOTIFICATION_TYPES.NOTIFICATION_CENTER_POPUPS_NOTIFICATION]: 12
};

export const DEFAULT_PRIORITY = 0;
