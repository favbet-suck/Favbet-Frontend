import { AText, Box, Button, InfoMessage, Link } from '@alf/uikit';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { PersonalOfficeWrapper } from '../../../common';

import styles from './index.module.css';

const SuccessUpload = ({ id }) => {
  const { t } = useI18n();
  const { config = {} } = useConfig(id);
  const { push } = useHistory();
  const email = useUserStore('email');
  const { profileDocuments, wallets } = useGeneralRoutes();
  const { okLink = wallets } = config;
  const onSuccess = () => push(okLink);

  return (
    <Box justify="center" component={PersonalOfficeWrapper}>
      <Box align="center" direction="column">
        <InfoMessage>
          <AText
            className={styles.successInfo}
            component="p"
            align="center"
            breed="B"
            color="po_txt_color_1"
            size="m"
            bottom="l"
          >
            {t('personaloffice.documents.verification.successinfo')}
          </AText>
          <AText
            className={styles.successInfo}
            component="p"
            align="center"
            size="m"
            color="po_txt_color_1"
            breed="B"
          >
            {t('personaloffice.documents.verification.successinfo1', [email])}
          </AText>
          <AText
            component="p"
            align="center"
            color="po_txt_color_1"
            size="m"
            className={styles.preLinkText}
          >
            {t('personaloffice.documents.verification.successinfo2')}
          </AText>
          <Link
            Component={LocalizedLink}
            to={profileDocuments}
            color="btn_quaternary_color_1"
            breed="B"
            className={styles.profile}
          >
            {t('personaloffice.documents.verification.successinfo3')}
          </Link>
        </InfoMessage>
        <Button
          onClick={onSuccess}
          fullWidth={true}
          className={styles.button}
          size="l"
        >
          {t('personaloffice.documents.verification.successtrack')}
        </Button>
      </Box>
    </Box>
  );
};

export default SuccessUpload;
