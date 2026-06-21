import { useCallback } from 'react';
import { AText, Box, Button, InfoMessage } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useConfig } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

const SuccessUpload = ({ id }) => {
  const { t } = useI18n();
  const { config = {} } = useConfig(id);
  const { push } = useHistory();

  const { okLink } = config;
  const onSuccess = useCallback(() => push(okLink), []);

  return (
    <Box component={PersonalOfficeWrapper} className={styles.wrapper}>
      <Box align="center" gap="ms" direction="column">
        <Icon
          name="icons/general/state/success2"
          color="state_success"
          className={styles.icon}
        />

        <InfoMessage>
          <AText
            component="p"
            align="center"
            breed="B"
            color="po_txt_color_1"
            size="l"
            className={styles.successTitle}
          >
            {t('web.profile.verification.success.header')}
          </AText>
          <AText
            component="p"
            align="center"
            size="m"
            breed="R"
            color="po_txt_color_1"
            className={styles.successInfo}
          >
            {t('web.profile.verification.success.description')}
          </AText>
        </InfoMessage>

        <Button
          onClick={onSuccess}
          fullWidth={true}
          className={styles.button}
          size="l"
        >
          {t('web.profile.verification.success.button')}
        </Button>
      </Box>
    </Box>
  );
};

export default SuccessUpload;
