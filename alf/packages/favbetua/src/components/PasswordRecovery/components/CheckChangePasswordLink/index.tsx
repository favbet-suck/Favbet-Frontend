import { AText, Box } from '@alf/uikit';
import { useStepperCtxStore } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const CheckChangePasswordLink = () => {
  const { t } = useI18n();
  const formData = useStepperCtxStore('formData');
  const email = formData?.email;

  return (
    <Box direction="column" align="center" padding="0">
      <Box bottom="ms" justify="center">
        <Image name="general/success" className={styles.icon} alt="" />
      </Box>

      <AText breed="R" size="m" color="txt_color_3" className={styles.text}>
        {t('web.recovery.email_message1')}

        <AText color="txt_color_3" size="m" breed="B">
          {t('web.recovery.email_message2', [email])}
        </AText>

        {` ${t('web.recovery.email_message3')}`}
      </AText>

      <AText breed="R" size="m" color="txt_color_3" className={styles.text}>
        {t('web.recovery.email_message4')}
      </AText>

      <AText
        transform="uppercase"
        breed="B"
        size="m"
        color="btn_quaternary_color_3"
        className={`${styles.text} ${styles.supportLink}`}
        onClick={window.ShowSupport}
      >
        {t('passwordRecovery.forgotPassword.supportLink')}
      </AText>
    </Box>
  );
};
