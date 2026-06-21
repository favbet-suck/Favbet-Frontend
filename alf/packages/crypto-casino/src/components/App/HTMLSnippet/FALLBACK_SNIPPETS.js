import confirmAgeEn from './snippets/confirm-age-en';
import confirmAgeRu from './snippets/confirm-age-ru';
import confirmAgeUk from './snippets/confirm-age-uk';
import privacyPolicyWithPreloaderEn from './snippets/content.privacy.policy_with-loader-en';
import footerHelpEn from './snippets/footer-help-1-en';
import footerHelpRu from './snippets/footer-help-1-ru';
import footerHelpUk from './snippets/footer-help-1-uk';
import footerInfoEn from './snippets/footer-info-1-en';
import footerInfoRu from './snippets/footer-info-1-ru';
import footerInfoUk from './snippets/footer-info-1-uk';
import footerInfoDesktopEn from './snippets/footer-info-en';
import footerInfoDesktopRu from './snippets/footer-info-ru';
import footerInfoDesktopUk from './snippets/footer-info-uk';
import forgotPasswordBanner from './snippets/forgot-password-banner';
import forgotPasswordBannerModal from './snippets/forgot-password-banner-modal';
import defaultBanner from './snippets/login-banner';
import defaultMobBanner from './snippets/login-banner-mob';
import loginBannerModal from './snippets/login-banner-modal';
import loginTitleEn from './snippets/login-title-en';
import loginTitleRu from './snippets/login-title-ru';
import loginTitleUk from './snippets/login-title-uk';
import MaintenanceNotificationEn from './snippets/maintenanceNotification-en';
import MaintenanceNotificationUk from './snippets/maintenanceNotification-uk';
import registerBannerModal from './snippets/register-banner-modal';
import responsibleGamingEn from './snippets/responsible-gaming-en';
import responsibleGamingEs from './snippets/responsible-gaming-es';
import responsibleGamingPt from './snippets/responsible-gaming-pt';
import responsibleGamingRu from './snippets/responsible-gaming-ru';
import responsibleGamingUk from './snippets/responsible-gaming-uk';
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
  'maintenance-notification': {
    en: MaintenanceNotificationEn,
    uk: MaintenanceNotificationUk
  },
  'login-title': {
    en: loginTitleEn,
    ru: loginTitleRu,
    uk: loginTitleUk
  },
  'login-banner-modal': {
    en: loginBannerModal
  },
  'register-banner-modal': {
    en: registerBannerModal
  },
  'banner-default': {
    en: defaultBanner,
    ru: defaultBanner,
    uk: defaultBanner
  },
  'mob-banner-default': {
    en: defaultMobBanner,
    ru: defaultMobBanner,
    uk: defaultMobBanner
  },
  'confirm-age': {
    en: confirmAgeEn,
    ru: confirmAgeRu,
    uk: confirmAgeUk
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
  'responsible-gaming': {
    en: responsibleGamingEn,
    ru: responsibleGamingRu,
    uk: responsibleGamingUk,
    pt: responsibleGamingPt,
    es: responsibleGamingEs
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
  },
  FOOTER_INFO: {
    en: footerInfoDesktopEn,
    ru: footerInfoDesktopRu,
    uk: footerInfoDesktopUk
  },
  'footer-info-1': {
    en: footerInfoEn,
    ru: footerInfoRu,
    uk: footerInfoUk
  },
  'footer-help-1': {
    en: footerHelpEn,
    ru: footerHelpRu,
    uk: footerHelpUk
  },
  'forgot-password-banner': {
    en: forgotPasswordBanner
  },
  'forgot-password-banner-modal': {
    en: forgotPasswordBannerModal
  },
  'content.privacy.policy__with-preloader': {
    en: privacyPolicyWithPreloaderEn
  }
};
