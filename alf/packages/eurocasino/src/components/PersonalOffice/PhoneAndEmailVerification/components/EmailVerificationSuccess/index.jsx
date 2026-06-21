import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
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
      <Box className={styles.contentWrapper}>
        <Image name="general/success" className={styles.icon} alt="" />

        <Box direction="column" gap="s">
          <AText align="center" breed="BU" color="state_success" size="xl">
            {t('web.email.verification.successful.header')}
          </AText>
          <AText align="center" breed="R" color="txt_color_1" size="m">
            {t('web.email.verification.successful.description')}
          </AText>
        </Box>

        <Button
          onClick={onSuccess}
          actionType="color1"
          intent="tertiary"
          size="xl"
        >
          {t('web.email.verification.successful.button')}
        </Button>
      </Box>
    </Box>
  );
};

export default EmailVerificationSuccess;
