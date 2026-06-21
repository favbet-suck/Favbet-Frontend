import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';

import styles from '../../index.module.css';

export const BlockedByMaxLossLimitContent = () => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { lossLimits } = useGeneralRoutes();

  const handleRedirectToRG = () => {
    push(lossLimits);
  };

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
            {t('web.responsible.gambling.limits.loss.reached.1')}
            <AText
              breed="BU"
              align="center"
              className={styles.infoVerifiedText}
              color="accent_color_4"
            >
              {t('web.responsible.gambling.limits.loss.reached.2')}
            </AText>

            <AText
              breed="BU"
              align="center"
              className={styles.infoVerifiedText}
              color="txt_color_4"
            >
              {t('web.responsible.gambling.limits.loss.reached.3')}
            </AText>
          </AText>
        </Box>
      </Box>
      <Box className={styles.buttonContainer}>
        <Button
          onClick={handleRedirectToRG}
          fullWidth={true}
          intent="primary"
          isNextButton={true}
          actionType="color1"
          size="xl"
        >
          {t('web.responsible.gambling.limits.change')}
        </Button>
      </Box>
    </Box>
  );
};
