import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from '../../index.module.css';

export const PassportInVerificationContent = () => {
  const { t } = useI18n();

  return (
    <Box align="center" direction="column" className={styles.wrapper}>
      <Box className={clsx([styles.bgImages, styles.bgNoVerifiedImages])} />
      <Box className={styles.stopLogo} />

      <Box>
        <Box direction="column" className={styles.warningBlock}>
          <AText
            align="center"
            className={styles.infoVerifiedText}
            color="txt_color_4"
          >
            {t('web.games.verificationpopup.inverification.description')}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
