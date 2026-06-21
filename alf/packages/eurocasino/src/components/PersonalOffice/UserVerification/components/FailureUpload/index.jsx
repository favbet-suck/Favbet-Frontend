import { useCallback } from 'react';
import { AText, Box, Button, InfoMessage } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useConfig } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

const FailureUpload = ({ id }) => {
  const { t } = useI18n();
  const { config = {} } = useConfig(id);
  const { push } = useHistory();

  const { okLink } = config;

  const onSuccess = useCallback(() => push(okLink), []);

  return (
    <Box component={PersonalOfficeWrapper} className={styles.wrapper}>
      <Box align="center" gap="ms" direction="column">
        <Image name="general/error_dark" className={styles.icon} alt="" />

        <InfoMessage>
          <AText
            component="p"
            align="center"
            breed="B"
            color="po_txt_color_1"
            size="l"
            className={styles.successTitle}
          >
            {t('web.profile.verification.error.header')}
          </AText>
          <AText
            component="p"
            align="center"
            size="m"
            breed="R"
            color="po_txt_color_1"
            className={styles.successInfo}
          >
            {t('web.profile.verification.error.description')}
          </AText>
        </InfoMessage>

        <Button
          onClick={onSuccess}
          fullWidth={true}
          className={styles.button}
          size="l"
        >
          {t('web.profile.verification.error.button')}
        </Button>
      </Box>
    </Box>
  );
};

export default FailureUpload;
