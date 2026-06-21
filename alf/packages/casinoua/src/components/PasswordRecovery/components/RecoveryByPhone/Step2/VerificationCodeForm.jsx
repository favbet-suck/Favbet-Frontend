import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { Timer } from '@namespace/auth';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  DEFAULT_NOTIFICATION_TYPES,
  useNotifications
} from '@namespace/notifications';
import { passwordRecoveryCodeCheck } from '@namespace/user';
import DefaultToastLoginPage from '../../../../Notification/DefaultToastLoginPage';
import { formatPhone } from '../../../utils/formatPhone';
import { toPeriod } from '../../../utils/toPeriod';

import styles from './index.module.css';

const errorCodesToTranslation = {
  pds_1805: 'web.forgotpassword.phone.blocktitle',
  pds_1806: 'web.forgotpassword.phone.errorwrongcode'
};

export const VerificationCodeForm = ({
  isExpired,
  onGoFirst,
  onSuccess,
  onError,
  onExpired,
  onSetFormData,
  expiration,
  phoneNumber
}) => {
  const { t } = useI18n();
  const { customNotification } = useNotifications();

  const formMethods = useFormMethods({
    defaultValues: {
      code: ''
    }
  });

  const handleCodeVerification = useCallback(
    async (code) => {
      const [error, result] = await asyncAttempt(passwordRecoveryCodeCheck, {
        phone: Number(phoneNumber),
        code
      });

      const errorCode = error?.errorCode;

      if (errorCode) {
        if (errorCode === 'pds_1805') {
          onSetFormData({ expiration: toPeriod(error.data.expire) });
          onError({
            errorCode: `${errorCode}:OTP`,
            error: true
          });
        } else {
          const errorText = t(errorCodesToTranslation[errorCode]);

          customNotification({
            NotificationComponent: DefaultToastLoginPage,
            notificationType: DEFAULT_NOTIFICATION_TYPES.ERROR,
            notificationProps: {
              message: errorText
            }
          });
        }
      } else {
        onSuccess({ code: result.data.permission_code });
      }
    },
    [customNotification, onError, onSetFormData, onSuccess, phoneNumber, t]
  );

  const handleTryEmail = useCallback(() => {
    onGoFirst({ tab: 1 });
  }, [onGoFirst]);

  const handleSubmit = useCallback(
    async ({ code }) => {
      if (isExpired) {
        handleTryEmail();
      } else {
        handleCodeVerification(code);
      }
    },
    [handleCodeVerification, handleTryEmail, isExpired]
  );

  const components = [
    {
      type: FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
      className: styles.helperText,
      children: (
        <Box wrap={true} gap="m" justify="center">
          <AText className={styles.phoneInfo} color="po_txt_color_1">
            {t('web.forgotpassword.phone.sendinfo')}
          </AText>

          <AText breed="B" size="xl" color="po_txt_color_1">
            {formatPhone(phoneNumber)}
          </AText>
        </Box>
      )
    },
    !isExpired && {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'code',
      inputmode: 'numeric',
      autocomplete: 'one-time-code',
      placeholder: 'web.forgotpassword.phone.placeholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        wrapperClassName: styles.fieldWrap
      },
      size: 'm'
    },
    {
      type: FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
      className: styles.helperText,
      children: (
        <Box wrap={true} gap="xs">
          <Timer
            defaultValue={expiration}
            onCancel={onExpired}
            text={t('web.forgotpassword.phone.timer')}
          />
        </Box>
      )
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      size: 'xl',
      ...(isExpired
        ? {
            value: 'web.forgotpassword.phone.buttonemail',
            intent: 'primary',
            actionType: 'color4'
          }
        : {
            value: 'web.forgotpassword.phone.buttoncontinue'
          })
    }
  ];

  return (
    <FormBuilder
      wrapperClassName={styles.formBuilder}
      components={components}
      formMethods={formMethods}
      onSubmit={handleSubmit}
      formProps={{
        defaultCountryCode: 'UA',
        isShowPhoneMask: true
      }}
    />
  );
};
