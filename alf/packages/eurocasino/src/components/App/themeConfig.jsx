import clsx from 'clsx';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const elementsConfig = {
  Button: {
    dynamic: ({ size = 'm', iconOnly }) => {
      return {
        themeConfigClassName: clsx(
          styles.button,
          styles[`button_${size}`],
          iconOnly && styles.button_iconOnly
        )
      };
    },
    intents: {
      primary: {
        dynamic: ({ isNextButton }) => {
          if (isNextButton) {
            return {
              styles: {
                justifyContent: 'space-between'
              },
              elementRight: (
                <Icon name="icons/general/arrow-right" size="auto" />
              )
            };
          }

          return {};
        }
      }
    }
  },
  Input: {
    isFullFieldBorder: true,
    dynamic: ({ name = '' }) => {
      const params = {};
      if (name === 'email') {
        params.iconLeft = <Icon name="icons/general/mail" size="m" />;
      }
      if (
        name === 'password' ||
        name === 'newPassword' ||
        name === 'repeatNewPassword' ||
        name === 'currentPassword'
      ) {
        params.iconLeft = <Icon name="icons/general/lock" size="m" />;
      }
      return params;
    }
  },
  PhoneSearch: {
    isFullFieldBorder: true,
    noSuccessIntent: true,
    forceShowErrorIntent: true
  },
  Select: {
    isFullFieldBorder: true
  },
  TextArea: {
    isFullFieldBorder: true
  },
  DatePicker: {
    calendarIconClassName: styles.calendarIcon,
    calendarButtonsConfig: {
      fontStyle: 'italic',
      fontSize: '10px',
      borderRadius: '2px',
      firstButtonColor: 'var(--btn_quaternary_color_1)',
      generalButtonColor: 'var(--btn_primary_txt_color_1)',
      generalButtonBackgroundColor: 'var(--btn_primary_bg_color_1)'
    }
  },
  PaymentsView: {
    classNames: {
      paymentsViewWrapper: styles.paymentsViewWrapper,
      POwrapper: styles.paymentsViewWrapperPOwrapper,
      paymentsCarousel: styles.paymentsCarousel
    },
    wrapperCarousel: {
      width: {
        desktopStyles: {
          margin: '0 auto',
          padding: 0
        },
        mobileStyles: {
          width: 'calc(100% - 2 * var(--b-spacing-m)',
          margin: '0 auto',
          padding: 0
        }
      }
    },
    additionalMessage: {
      background: 'transparent',
      padding: '0'
    },
    infoMessageStyle: {
      color: 'var(--txt_color_1)',
      fontWeight: 'var(--b-font-weight-regular)'
    },
    extraConfig: {
      bounce: 0,
      adaptive: true,
      resizeOnContentsReady: true,
      centerInsufficientSlides: true
    }
  },
  InfoMessage: {
    className: styles.infoMessage,
    needInfoIcon: true,
    infoIconColor: 'state_info',
    infoIconSize: 'l',
    infoTextColor: 'po_txt_color_1',
    infoStyles: {
      fontWeight: 'var(--b-font-weight-bold)'
    }
  },
  TransactionsHistory: {
    cancelLabel: 'web.balance.deposithistory.filter.daterange.cancel',
    arrowConfig: {
      filterArrowName: 'icons/general/nav/arrow-down',
      arrowSize: 'xs'
    },
    wrapperClassName: styles.transactionsHistoryWrapper,
    applyBtnClassName: styles.applyBtn,
    controlWrapperClassName: styles.controlWrapperClassName
  },
  NoData: {
    config: {
      imgName: 'general/not_found',
      imageStyle: 'custom',
      style: {
        fontWeight: 'var(--b-font-weight-bold)',
        color: 'var(--po_txt_color_1)'
      }
    },
    Banner: {
      sizes:
        '(max-width: 480px) 91vw, (max-width: 580px) 70vw, (max-width: 750px) 60vw, (max-width: 1024px) 45vw, (max-width: 1200px) 60vw, 45vw',
      sizesRange: '640-3840',
      optimizeImages: true
    }
  },
  AlertNotification: {
    iconSize: 'l',
    fontSize: 'm'
  },
  PersonalOfficeColumns: {
    themeClassName: styles.personalOffice
  },
  Settings: {
    wrapperClassName: styles.settingsWrapper
  },
  LanguageSelect: {
    tiggerContentClass: styles.triggerContent,
    triggerContentTitleClass: styles.triggerContentTitle,
    languageSelect: styles.languageSelect,
    additionSelectTitleStyleClass: styles.additionSelectTitleStyleClass
  }
};
