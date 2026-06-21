import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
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

        <Box direction="column" gap="s">
          <AText align="center" breed="BU" color="state_error" size="xl">
            {t('web.email.verification.unsuccessful.header')}
          </AText>
          <AText align="center" breed="R" color="txt_color_1" size="m">
            {t('web.email.verification.unsuccessful.text')}
          </AText>
        </Box>

        <Button
          onClick={onEmailVerify}
          actionType="color1"
          intent="tertiary"
          size="xl"
        >
          {t('web.email.verification.unsuccessful.button')}
        </Button>
      </Box>
    </Box>
  );
};

export default EmailVerificationError;
