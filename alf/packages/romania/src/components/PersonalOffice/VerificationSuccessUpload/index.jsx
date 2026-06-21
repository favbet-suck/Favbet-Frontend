import { useCallback } from 'react';
import { AText, Box, Button, InfoMessage, Link } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

export const VerificationSuccessUpload = ({ id }) => {
  const { t } = useI18n();
  const { config = {} } = useConfig(id);
  const { push } = useHistory();
  const { profileDocuments, wallets } = useGeneralRoutes();
  const { okLink = wallets } = config;
  const onSuccess = useCallback(() => push(okLink), [okLink, push]);

  return (
    <Box justify="center" component={PersonalOfficeWrapper}>
      <Box align="center" direction="column">
        <InfoMessage>
          <AText
            component="p"
            align="center"
            breed="B"
            color="po_txt_color_1"
            size="m"
          >
            {t('personaloffice.documents.verification.successinfo')}
          </AText>
          <AText
            component="p"
            align="center"
            breed="B"
            color="po_txt_color_1"
            size="m"
          >
            {t('verificationWizard.step.success.info_2')}
          </AText>
          <AText component="p" align="center" size="m" color="po_txt_color_1">
            {t('verificationWizard.step.success.info_3')}
            <Link
              Component={LocalizedLink}
              to={profileDocuments}
              color="btn_quaternary_color_1"
              breed="B"
              className={styles.profile}
            >
              {t('verificationWizard.step.success.info_4')}
            </Link>
          </AText>
        </InfoMessage>
        <Button
          onClick={onSuccess}
          fullWidth={true}
          className={styles.button}
          size="l"
        >
          {t('verificationWizard.step.success.okButton')}
        </Button>
      </Box>
    </Box>
  );
};
