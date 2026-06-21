import footerInfoEn from './snippets/footer-info-en';
import footerInfoRu from './snippets/footer-info-ru';
import loginBannerRu from './snippets/login-banner-ru';
import loginBannerEn from './snippets/login-banner-uk';
import passwordRecoveryBannerEn from './snippets/password-recovery-banner-en';
import passwordRecoveryBannerRu from './snippets/password-recovery-banner-ru';
import registerBannerRu from './snippets/reg-banner-ru';
import registerBannerEn from './snippets/reg-banner-uk';
import registerSuccessEn from './snippets/register-success-en';
import registerSuccessRu from './snippets/register-success-ru';
import registerSuccessUk from './snippets/register-success-uk';

export const FALLBACK_SNIPPETS = {
  'footer-info-1': {
    en: footerInfoEn,
    ru: footerInfoRu
  },
  'login-banner-1': {
    en: loginBannerEn,
    ru: loginBannerRu
  },
  'register-banner-1': {
    en: registerBannerEn,
    ru: registerBannerRu
  },
  'password-recovery-banner': {
    en: passwordRecoveryBannerEn,
    ru: passwordRecoveryBannerRu
  },
  'register-success': {
    en: registerSuccessEn,
    uk: registerSuccessUk,
    ru: registerSuccessRu
  }
};
