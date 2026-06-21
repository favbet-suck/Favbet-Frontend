import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const CheckChangePasswordLink = () => {
  const { t } = useI18n();

  return (
    <Box className={styles.wrapper} direction="column" align="center" gap="lg">
      <Image name="general/email" alt="done" width="120px" height="120px" />
      <Box direction="column" gap="s">
        <AText
          breed="BU"
          size="xl"
          color="accent_color_1"
          className={styles.text}
        >
          {t('passwordRecovery.sendChangePasswordLinkToEmailTitle')}
        </AText>
        <AText breed="R" size="m" color="txt_color_1" className={styles.text}>
          {t('passwordRecovery.sendChangePasswordLinkToEmail')}
        </AText>
      </Box>

      <Box direction="column" gap="s" className={styles.wrapperButton}>
        <AText align="center">
          {t('passwordRecovery.forgotPassword.dontReceiveEmail')}
        </AText>
        <Button
          actionType="color4"
          onClick={window.ShowSupport}
          className={styles.submitButton}
          size="l"
        >
          {t('passwordRecovery.forgotPassword.supportLink')}
        </Button>
        <AText size="s" color="txt_color_3" align="center">
          {t('passwordRecovery.forgotPassword.spam')}
        </AText>
      </Box>
    </Box>
  );
};
