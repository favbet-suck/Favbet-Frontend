import { useCallback } from 'react';
import { AText, Box, Button, InfoMessage } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useConfig } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

const EmailVerificationSuccess = ({ id }) => {
  const { t } = useI18n();
  const { config = {} } = useConfig(id);
  const { push } = useHistory();

  const { okLink } = config;
  const onSuccess = useCallback(() => push(okLink), []);

  return (
    <Box component={PersonalOfficeWrapper} className={styles.wrapper}>
      <Box className={styles.bg} />
      <Box className={styles.contentWrapper}>
        <Image name="general/success" className={styles.icon} alt="" />

        <InfoMessage align="center">
          <AText
            component="p"
            align="center"
            breed="B"
            color="txt_color_1"
            size="l"
            className={styles.successTitle}
          >
            {t('web.email.verification.successful.header')}
          </AText>
          <AText align="center" size="m" breed="B" color="accent_color_4">
            {t('web.email.verification.successful.text.10FS')}
            <AText align="center" size="m" breed="B" color="txt_color_1">
              {t('web.email.verification.successful.text')}
            </AText>
          </AText>
        </InfoMessage>

        <Button
          onClick={onSuccess}
          fullWidth={true}
          className={styles.button}
          size="l"
        >
          {t('web.email.verification.successful.button')}
        </Button>
      </Box>
    </Box>
  );
};

export default EmailVerificationSuccess;
