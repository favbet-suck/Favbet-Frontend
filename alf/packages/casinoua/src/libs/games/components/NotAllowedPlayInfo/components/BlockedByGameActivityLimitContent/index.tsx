import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from '../../index.module.css';

export const BlockedByGameActivityLimitContent = () => {
  const { t } = useI18n();

  return (
    <Box align="center" direction="column" className={styles.wrapper}>
      <Box className={clsx([styles.bgImages, styles.bgLudomanImages])} />
      <Box className={styles.stopLogo} />

      <Box>
        <Box className={styles.warningBlock}>
          <AText
            breed="BU"
            align="center"
            className={styles.infoVerifiedText}
            color="txt_color_4"
          >
            {t('web.responsible.gambling.limits.sessionduration.1')}
            <AText
              breed="BU"
              align="center"
              className={styles.infoVerifiedText}
              color="accent_color_4"
            >
              {t('web.responsible.gambling.limits.sessionduration.2')}
            </AText>
            <AText
              breed="BU"
              align="center"
              className={styles.infoVerifiedText}
              color="txt_color_4"
            >
              {t('web.responsible.gambling.limits.sessionduration.3')}
            </AText>
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
