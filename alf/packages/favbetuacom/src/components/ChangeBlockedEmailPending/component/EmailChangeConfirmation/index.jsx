import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

export const EmailChangeConfirmation = () => {
  const { t } = useI18n();

  return (
    <Box direction="column" gap="m" className={styles.wrapper}>
      <Box justify="center">
        <Image name="general/email" width="100px" height="100px" alt="email" />
      </Box>

      <Box top="m" justify="center">
        <AText breed="BU" color="txt_color_3" size="2xl" align="center">
          {t('web.login.confirmationemail.1')}
        </AText>
      </Box>

      <AText color="txt_color_3">{t('web.login.confirmationemail.2')}</AText>
      <AText color="txt_color_3">{t('web.login.confirmationemail.3')}</AText>
      <AText color="txt_color_3" align="center">
        {t('web.login.confirmationemail.4')}
      </AText>
    </Box>
  );
};
