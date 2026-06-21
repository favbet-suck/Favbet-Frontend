import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';

import styles from '../../index.module.css';

export const MandatoryLimitContent = () => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { responsibleGambling } = useGeneralRoutes();

  const handleRedirectToRG = () => {
    push(responsibleGambling);
  };

  return (
    <Box align="center" direction="column" className={styles.wrapper}>
      <Box className={clsx([styles.bgImages, styles.bgNoVerifiedImages])} />

      <Box>
        <Box className={styles.warningBlock}>
          <AText
            breed="BU"
            align="center"
            className={styles.infoVerifiedText}
            color="accent_color_4"
          >
            {t('unavailablegame.nonsetlimits.message1')}
            <AText
              breed="BU"
              align="center"
              className={styles.infoVerifiedText}
              color="txt_color_4"
            >
              {t('unavailablegame.nonsetlimits.message2')}
            </AText>
          </AText>
        </Box>
      </Box>
      <Box direction="column" className={styles.buttonContainer}>
        <Box className={styles.buttonDecorContainer}>
          <Box className={styles.buttonPharaon} />
          <Box className={styles.buttonPharaonHand} />
        </Box>
        <Button
          onClick={handleRedirectToRG}
          fullWidth={true}
          intent="primary"
          isNextButton={true}
          actionType="color1"
          size="xl"
          className={styles.buttonIndex}
        >
          {t('unavailablegame.nonsetlimits.button')}
        </Button>
      </Box>
    </Box>
  );
};
