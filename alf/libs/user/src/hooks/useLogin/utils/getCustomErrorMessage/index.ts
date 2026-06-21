import { TFunction } from '@namespace/i18n/src/types/tFunction';
import { getBlockErrorMessage } from '../../getBlockErrorMessage';

type LoginErrorData = {
  blockCode?: string;
  mainAccountEmail?: string;
};

type LoginError = {
  errorCode?: string;
  data?: LoginErrorData | null;
};

const CODE_ERROR_BY_PHONE_FAILED = 'pds_1435';
const CODE_ERROR_BY_EMAIL_FAILED = 'pds_1436';
const CODE_ERROR_BY_LOGIN_FAILED = 'pds_1437';
const CODE_ERROR_BY_PASSWORD_EXPIRED = 'pds_1421';

export const getCustomErrorMessage = (error: LoginError, t: TFunction) => {
  const { errorCode, data } = error ?? {};
  const { blockCode, mainAccountEmail } = data ?? {};

  if (errorCode === CODE_ERROR_BY_PHONE_FAILED) {
    return 'web.login.phone.errorwrongcredentials';
  }

  if (
    errorCode === CODE_ERROR_BY_EMAIL_FAILED ||
    errorCode === CODE_ERROR_BY_LOGIN_FAILED
  ) {
    return 'accountingmessages.accounting_error_134';
  }

  if (errorCode === CODE_ERROR_BY_PASSWORD_EXPIRED) {
    return 'login.error.1421';
  }

  if (blockCode) {
    return getBlockErrorMessage({ blockCode, mainAccountEmail, t });
  }

  return undefined;
};
