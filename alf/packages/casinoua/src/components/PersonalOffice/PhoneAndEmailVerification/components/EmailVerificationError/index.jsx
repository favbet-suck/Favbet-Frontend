import { useCallback } from 'react';
import { AText, Box, Button, InfoMessage } from '@alf/uikit';
import {
  PersonalOfficeWrapper,
  sendVerificationEmail
} from '@namespace/account';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useNotifications } from '@namespace/notifications';

import styles from './index.module.css';

const EmailVerificationError = () => {
  const { t } = useI18n();
  const { successNotification, errorNotification } = useNotifications();
  const { pdsEmailVerificationApi = false } = useOtherSettings();

  const onEmailVerify = useCallback(() => {
    sendVerificationEmail({ pdsEmailVerificationApi })
      .then(() =>
        successNotification(
          t('profile.data.verificationEmail.successNotification')
        )
      )
      .catch(() =>
        errorNotification(t('profile.data.verificationEmail.errorNotification'))
      );
  }, [successNotification, errorNotification, t]);

  return (
    <Box component={PersonalOfficeWrapper} className={styles.wrapper}>
      <Box className={styles.contentWrapper}>
        <Image name="general/error_dark" className={styles.icon} alt="" />

        <InfoMessage align="center" className={styles.info}>
          <AText
            component="p"
            align="center"
            breed="B"
            color="txt_color_1"
            size="l"
            className={styles.successTitle}
          >
            {t('web.email.verification.unsuccessful.header')}
          </AText>
          <AText align="center" size="m" breed="B" color="txt_color_1">
            {t('web.email.verification.unsuccessful.text')}
          </AText>
        </InfoMessage>

        <Button
          onClick={onEmailVerify}
          fullWidth={true}
          className={styles.button}
          size="l"
        >
          {t('web.email.verification.unsuccessful.button')}
        </Button>
      </Box>
    </Box>
  );
};

export default EmailVerificationError;
