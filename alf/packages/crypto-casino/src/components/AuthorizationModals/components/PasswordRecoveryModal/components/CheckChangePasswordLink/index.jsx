import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const CheckChangePasswordLink = () => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();

  return (
    <Box className={styles.wrapper} direction="column" align="center" gap="l">
      <Image name="general/email" alt="done" width="120px" height="72px" />
      <Box direction="column" gap="s">
        <AText
          breed="BU"
          size="xl"
          color="po_txt_color_1"
          className={styles.text}
        >
          {t('passwordRecovery.sendChangePasswordLinkToEmailTitle')}
        </AText>
        <AText breed="R" size="m" color="txt_color_1" className={styles.text}>
          {t('passwordRecovery.sendChangePasswordLinkToEmail')}
        </AText>
      </Box>

      <Button
        actionType="color2"
        onClick={window.ShowSupport}
        className={styles.submitButton}
        size={isDesktop ? 'l' : 'xl'}
      >
        {t('passwordRecovery.forgotPassword.supportLink')}
      </Button>
    </Box>
  );
};

export default CheckChangePasswordLink;
