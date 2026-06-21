import loginTitleEn from './snippets/login-title-en';
import loginTitleRu from './snippets/login-title-ru';
import loginTitleUk from './snippets/login-title-uk';
import successDepositEn from './snippets/successful-deposit-en';
import successDepositRu from './snippets/successful-deposit-ru';
import successDepositUa from './snippets/successful-deposit-ua';
import helpUa from './snippets/ua-help-en';
import unsuccessfulDepositEn from './snippets/unsuccessful-deposit-en';
import unsuccessfulDepositRu from './snippets/unsuccessful-deposit-ru';
import unsuccessfulDepositUa from './snippets/unsuccessful-deposit-ua';
import uploadFileInfoMessageEn from './snippets/upload-file-info-message-en';
import uploadFileInfoMessageRu from './snippets/upload-file-info-message-ru';
import uploadFileInfoMessageUk from './snippets/upload-file-info-message-uk';

export const FALLBACK_SNIPPETS = {
  'login-title': {
    en: loginTitleEn,
    ru: loginTitleRu,
    uk: loginTitleUk
  },
  'info-message-snippet': {
    en: uploadFileInfoMessageEn,
    ru: uploadFileInfoMessageRu,
    uk: uploadFileInfoMessageUk
  },
  'help-ua': {
    en: helpUa,
    ru: helpUa,
    uk: helpUa
  },
  'unsuccessful-deposit': {
    en: unsuccessfulDepositEn,
    ru: unsuccessfulDepositRu,
    uk: unsuccessfulDepositUa
  },
  'success-deposit': {
    en: successDepositEn,
    ru: successDepositRu,
    uk: successDepositUa
  }
};
