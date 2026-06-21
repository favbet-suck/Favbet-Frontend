import { useCallback } from 'react';
import { AText, Box, Button, InfoMessage, Link } from '@alf/uikit';
import { PersonalOfficeWrapper, useStatuses } from '@namespace/account';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

const SuccessUpload = ({ id }) => {
  const { t } = useI18n();
  const { config = {} } = useConfig(id);
  const { push } = useHistory();
  const email = useUserStore('email');
  const accountStatuses = useStatuses();
  const { isAdditionalInfoRequested } = accountStatuses;
  const { profilePage, wallets } = useGeneralRoutes();
  const { okLink = wallets } = config;
  const onSuccess = useCallback(() => push(okLink), []);

  return (
    <Box justify="center" component={PersonalOfficeWrapper}>
      <Box align="center" direction="column">
        <Image name="general/success" className={styles.icon} alt="" />
        <InfoMessage>
          <AText
            component="p"
            align="center"
            breed="B"
            color="po_txt_color_1"
            size="m"
          >
            {t(
              isAdditionalInfoRequested
                ? 'web.personaloffice.additionaldocs.successinfo'
                : 'personalOffice.documents.verification.successInfo'
            )}
          </AText>
          <AText
            component="p"
            align="center"
            size="m"
            color="po_txt_color_1"
            className={styles.successInfo}
          >
            {email
              ? t('personalOffice.documents.verification.successInfo1', [email])
              : t(
                  'personalOffice.documents.verification.success.noemail.Info1'
                )}
          </AText>
          <AText component="p" align="center" size="m" color="po_txt_color_1">
            {t('personalOffice.documents.verification.successInfo2')}
            <Link Component={LocalizedLink} to={profilePage}>
              <AText
                color="btn_quaternary_color_1"
                breed="B"
                className={styles.profile}
              >
                {t('personalOffice.documents.verification.successInfo3')}
              </AText>
            </Link>
          </AText>
        </InfoMessage>
        <Button
          onClick={onSuccess}
          fullWidth={true}
          className={styles.button}
          size="l"
        >
          {t('personalOffice.documents.verification.successTrack')}
        </Button>
      </Box>
    </Box>
  );
};

export default SuccessUpload;
