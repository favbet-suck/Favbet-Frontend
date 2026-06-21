import { useCallback } from 'react';
import { AText, Box, Button, InfoMessage } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useConfig } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

const VerificationFailure = ({ id }) => {
  const { t } = useI18n();
  const { config = {} } = useConfig(id);
  const { push } = useHistory();
  const { backLink } = config;

  const onSubmit = useCallback(() => {
    push(backLink);
  }, [push, backLink]);

  return (
    <Box justify="center" component={PersonalOfficeWrapper}>
      <Box align="center" direction="column">
        <Image name="general/error" className={styles.icon} alt="" />

        <InfoMessage>
          <AText
            component="p"
            align="center"
            breed="B"
            color="po_txt_color_1"
            size="m"
          >
            {t('verificationWizard.step.uploadDocuments.serverError')}
          </AText>
        </InfoMessage>

        <Button onClick={onSubmit} className={styles.tryAgainButton} size="l">
          {t('personalOffice.documents.verification.tryAgain')}
        </Button>
      </Box>
    </Box>
  );
};

export default VerificationFailure;
