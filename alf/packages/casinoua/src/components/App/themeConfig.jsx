import { BorderBottom } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { ButtonBadge } from '../ButtonBadge';

export const elementsConfig = {
  Button: {
    intents: {
      primary: {
        dynamic: ({ isNextButton, badgeText }) => {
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

          if (badgeText) {
            return {
              styles: {
                position: 'relative'
              },
              badgeElement: <ButtonBadge text={badgeText} />
            };
          }
          return {};
        },
        styles: {
          textTransform: 'none'
        }
      }
    }
  },
  Input: {
    dynamic: ({
      disabled = false,
      isDisabledBottomElement = false,
      intent = 'default',
      name = ''
    }) => {
      const params = {};
      if (
        !disabled &&
        !isDisabledBottomElement &&
        (intent === 'default' || intent === null || intent === 'ghost')
      ) {
        params.bottomElement = <BorderBottom />;
      }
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
    dynamic: ({
      disabled = false,
      isDisabledBottomElement = false,
      intent = 'default'
    }) => {
      if (
        !disabled &&
        !isDisabledBottomElement &&
        (intent === 'default' || intent === 'success')
      ) {
        return { bottomElement: <BorderBottom /> };
      }
      return {};
    }
  },
  Select: {
    dynamic: ({
      disabled = false,
      isDisabledBottomElement = false,
      intent = 'default'
    }) => {
      if (
        !disabled &&
        !isDisabledBottomElement &&
        (intent === 'default' || intent === null)
      ) {
        return { bottomElement: <BorderBottom /> };
      }
      return {};
    }
  },
  TextArea: {
    dynamic: ({
      disabled = false,
      isDisabledBottomElement = false,
      intent = 'default'
    }) => {
      if (
        !disabled &&
        !isDisabledBottomElement &&
        (intent === 'default' || intent === null)
      ) {
        return { bottomElement: <BorderBottom /> };
      }
      return {};
    }
  },
  DatePicker: {
    dynamic: ({
      disabled = false,
      isDisabledBottomElement = false,
      focus = false,
      success = false,
      error = false,
      open = false
    }) => {
      if (
        !disabled &&
        !isDisabledBottomElement &&
        !focus &&
        !success &&
        !open &&
        !error
      ) {
        return { bottomElement: <BorderBottom /> };
      }
      return {};
    }
  },
  PaymentsView: {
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
      resizeOnContentsReady: true
    }
  },
  InfoMessage: {
    needInfoIcon: true,
    infoIconColor: 'accent_color_2',
    infoTextColor: 'txt_color_1',
    infoStyles: { padding: '0' }
  },
  TransactionsHistory: {
    cancelLabel: 'web.balance.deposithistory.filter.daterange.cancel',
    arrowConfig: {
      filterArrowName: 'icons/general/nav/arrow-down',
      arrowSize: 'xs'
    }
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
  }
};
