import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const CheckChangePasswordLink = () => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();

  return (
    <Box className={styles.wrapper} direction="column" align="center">
      <Image name="general/send-email" className={styles.icon} alt="" />

      <AText
        breed="BU"
        size="xl"
        color="accent_color_1"
        align="center"
        className={styles.title}
      >
        {t(`passwordRecovery.sendChangePasswordLinkToEmailTitle`)}
      </AText>
      <AText
        breed="R"
        size="m"
        color="txt_color_1"
        align="center"
        className={styles.first}
      >
        {t(`passwordRecovery.sendChangePasswordLinkToEmailFirst`)}
      </AText>

      {isMobile && (
        <AText
          breed="R"
          size="m"
          color="txt_color_1"
          align="center"
          className={styles.second}
        >
          {t(`passwordRecovery.sendChangePasswordLinkToEmail.dontReceiveEmail`)}
        </AText>
      )}
      <Button
        actionType="color1"
        intent="tertiary"
        onClick={window.ShowSupport}
        className={styles.submitButton}
        size="xl"
      >
        {t(
          isMobile
            ? 'passwordRecovery.forgotPassword.supportLinkMobile'
            : 'passwordRecovery.forgotPassword.supportLink'
        )}
      </Button>
      <AText
        breed="R"
        size="m"
        color="txt_color_3"
        align="center"
        className={styles.spamFolder}
      >
        {t(`passwordRecovery.sendChangePasswordLinkToEmailSpamFolder`)}
      </AText>
    </Box>
  );
};

export default CheckChangePasswordLink;
