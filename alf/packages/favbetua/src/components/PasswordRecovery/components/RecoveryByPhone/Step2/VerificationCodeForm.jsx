import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { Timer } from '@namespace/auth';
import {
  FORM_VALIDATION_TYPES,
  FormBuilder,
  FormHelpText,
  InputField,
  SubmitButton,
  useFormMethods
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { passwordRecoveryCodeCheck } from '@namespace/user';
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
  const { errorNotification } = useNotifications();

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

          errorNotification(errorText);
        }
      } else {
        onSuccess({ code: result.data.permission_code });
      }
    },
    [errorNotification, onError, onSetFormData, onSuccess, phoneNumber, t]
  );

  const handleTryEmail = useCallback(() => {
    onGoFirst({ tab: 0 });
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

  return (
    <FormBuilder
      wrapperClassName={styles.formBuilder}
      formMethods={formMethods}
      onSubmit={handleSubmit}
      formProps={{
        defaultCountryCode: 'UA',
        isShowPhoneMask: true
      }}
    >
      <FormHelpText className={styles.helperText}>
        <Box
          direction="column"
          wrap={true}
          gap="m"
          justify="center"
          align="center"
          data-role="password-recovery-phone-info-text"
        >
          <AText className={styles.phoneInfo} color="po_txt_color_1">
            {t('web.forgotpassword.phone.sendinfo')}
          </AText>

          <AText breed="B" size="xl" color="po_txt_color_1">
            {formatPhone(phoneNumber)}
          </AText>
        </Box>
      </FormHelpText>
      {!isExpired && (
        <InputField
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="web.forgotpassword.phone.placeholder"
          validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
          classNames={{ wrapperClassName: styles.fieldWrap }}
        />
      )}
      <FormHelpText
        className={styles.helperText}
        data-role="password-recovery-phone-info"
      >
        <Box wrap={true} gap="xs">
          <Timer
            data-role="password-recovery-phone-timer"
            defaultValue={expiration}
            onCancel={onExpired}
            text={t('web.forgotpassword.phone.timer')}
          />
        </Box>
      </FormHelpText>
      <SubmitButton
        size="xl"
        value={
          isExpired
            ? 'web.forgotpassword.phone.buttonemail'
            : 'web.forgotpassword.phone.buttoncontinue'
        }
      />
    </FormBuilder>
  );
};
