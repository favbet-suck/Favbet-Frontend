import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE } from '@namespace/account';
import { useI18n } from '@namespace/i18n';
import { useUserOptions, useUserStore } from '@namespace/user/src/store';

import styles from '../../index.module.css';

export const AdditionalDocumentRequiredOtherContent = () => {
  const { t } = useI18n();
  const email = useUserStore('email');
  const { additionalInfoDocTypeOther } = useUserOptions([
    'additionalInfoDocTypeOther'
  ]);

  return (
    <Box align="center" direction="column" className={styles.wrapper}>
      <Box className={clsx([styles.bgImages, styles.bgNoVerifiedImages])} />
      <Box className={styles.stopLogo} />

      <Box>
        <Box direction="column" className={styles.warningBlock}>
          <AText
            align="center"
            className={styles.infoVerifiedText}
            color="txt_color_1"
          >
            {additionalInfoDocTypeOther ===
            ADDITIONAL_INFO_DOC_TYPE_OTHER_NO_EMAIL_CODE ? (
              <>
                {t(
                  'web.games.verificationpopup.additionalinformationother.noemail1'
                )}
                <br />
                {t(
                  'web.games.verificationpopup.additionalinformationother.noemail2'
                )}
              </>
            ) : (
              <>
                {t(
                  'web.games.verificationpopup.additionalinformationother.description.1'
                )}
                <AText
                  align="center"
                  className={styles.infoVerifiedText}
                  color="txt_color_5"
                >
                  {email}
                </AText>
                {t(
                  'web.games.verificationpopup.additionalinformationother.description.2'
                )}
              </>
            )}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
