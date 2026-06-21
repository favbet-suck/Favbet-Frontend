import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const CheckChangePasswordLink = () => {
  const { t } = useI18n();

  return (
    <Box className={styles.wrapper} direction="column" align="center">
      <Image name="general/success" className={styles.icon} alt="" />
      <AText breed="R" size="m" color="txt_color_3" className={styles.text}>
        {t(`passwordRecovery.sendChangePasswordLinkToEmailTitle`)}
      </AText>
      <AText breed="R" size="m" color="txt_color_3" className={styles.text}>
        {t(`passwordRecovery.sendChangePasswordLinkToEmailFirst`)}
      </AText>
      <AText breed="R" size="m" color="txt_color_3" className={styles.text}>
        {t(`passwordRecovery.sendChangePasswordLinkToEmailSecond`)}
      </AText>
      <Button
        actionType="color3"
        onClick={window.ShowSupport}
        className={styles.submitButton}
        size="xl"
      >
        {t('passwordRecovery.forgotPassword.supportLink')}
      </Button>
    </Box>
  );
};

export default CheckChangePasswordLink;
