import { getPaymentsConfig } from '../../libs/payments/api';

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
    }
  },
  Input: {
    isFullFieldBorder: true
  },
  Select: {
    isShowIconInside: true
  },
  TextArea: {
    isFullFieldBorder: true
  },
  TextareaAutoSize: {
    isFullFieldBorder: true
  },
  PhoneSearch: {
    isFullFieldBorder: true
  },
  AlertNotification: {
    iconSize: 'l',
    crossIconSize: 's',
    fontSize: 'm'
  },
  Notification: {
    timeout: 15000
  },
  PaymentConfigSW: {
    getPaymentsConfig
  },
  TournamentWidget: {
    config: {
      dateTextColor: 'po_txt_color_2'
    }
  },
  FixedChatButton: {
    sizes: {
      desktop: 'xl',
      mobile: 'l'
    }
  }
};
