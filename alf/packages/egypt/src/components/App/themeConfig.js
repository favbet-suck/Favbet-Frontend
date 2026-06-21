import { getPaymentsConfig } from '../../libs/payments/api';

import styles from './index.module.css';

export const elementsConfig = {
  Button: {
    dynamic: ({ name }) => {
      if (name === 'forgotPasswordButton') {
        return {
          styles: {
            textTransform: 'none'
          }
        };
      }
      return {};
    },
    styles: {
      borderRadius: 'var(--b-border-radius-custom-button)'
    }
  },
  Input: {
    isFullFieldBorder: true
  },
  TextArea: {
    isFullFieldBorder: true
  },
  PersonalOfficeColumns: {
    gap: 'm',
    desktopStyles: {
      padding: 'var(--b-spacing-ms) var(--b-spacing-m)'
    }
  },
  PhoneSearch: {
    isFullFieldBorder: true,
    isNeedSearchBorder: false,
    isNeedContentBorder: true
  },
  PersonalOfficeWrapper: {
    styles: {
      desktopStyles: {
        borderTop: 'none',
        padding: 0
      },
      mobileStyles: {
        borderTop: 'none'
      }
    }
  },
  TransactionResultIframe: {
    styles: {
      minHeight: 'max(calc(100vh - var(--header-height) - 80px), 700px)',
      marginTop: 0,
      colorScheme: 'normal'
    }
  },
  MailNewMessage: {
    styles: {
      margin: '0 auto'
    }
  },
  AlertNotification: {
    iconSize: 'l',
    crossIconSize: 's',
    fontSize: 'm',
    customCrossIconStyles: {
      top: 'auto'
    },
    classNames: {
      messageClassName: styles.messageClassName,
      typeIcon: styles.typeIcon
    },
    styles: {
      borderRadius: 'var(--b-border-radius-xl)',
      padding: 'var(--b-spacing-mxxs)'
    }
  },
  DefaultToast: {
    className: styles.defaultToastClassName
  },
  GlobalError: {
    isNeedDefaultMargin: false
  },
  Notification: {
    themeClassName: styles.notificationWrapper,
    timeout: 5000,
    iconMobileColor: 'txt_color_1'
  },
  VerifiedUserToast: {
    themeClassName: styles.notificationStatusWrapper,
    messageColor: 'txt_color_1'
  },
  Settings: {
    wrapper: {
      padding: 'var(--b-spacing-ms) var(--b-spacing-m) !important'
    }
  },
  Select: {
    additionSelectStyles: {
      triggerContentClass: styles.triggerContent,
      triggerContentClassActive: styles.triggerContentActive
    },
    additionSelectContentStyle: styles.additionSelectContentStyle,
    additionSelectOptionStyle: {
      activeTitle: styles.active
    },
    isRegularHover: true
  },
  NoData: {
    config: {
      imageStyle: 'custom',
      style: {
        marginTop: 'var(--b-spacing-s)',
        fontWeight: 'var(--b-font-weight-black)',
        color: 'var(--po_txt_color_1)',
        maxWidth: '320px'
      }
    }
  },
  HeaderMobile: {
    styles: { margin: 'var(--b-spacing-s) 0px', padding: '0px' }
  },
  PaymentConfigSW: {
    getPaymentsConfig
  },
  InfoMessage: {
    infoIcon: 'icons/general/state/info',
    infoIconColor: 'state_info',
    infoTextColor: 'po_txt_color_1',
    infoIconSize: 'xl',
    infoTextSize: 'm',
    infoTextBreed: 'B',
    infoClassName: styles.infoMessage,
    infoMessageBottomSpace: '0'
  },
  TransactionResultToast: {
    toastClassName: styles.depositResultToast,
    toastCloseIconClassName: styles.depositResultToastCloseIcon,
    toastMessageClassName: styles.depositResultToastMessage,
    completedIcon: 'icons/general/state/checkmark',
    canceledIcon: 'icons/general/state/forbiddenmark',
    pendingIcon: 'icons/general/state/info'
  },
  PaymentSimpleCarousel: {
    responsiveSlideWidth: true,
    slideClassName: styles.slide,
    slideNameBreed: 'R'
  },
  WithdrawalLimitToast: {
    toastClassName: styles.withdrawalLimitToast
  }
};
