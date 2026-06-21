import { useEffect } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useStepperCtxActions } from '@namespace/common';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from '../../index.module.css';

const ErrorMessage = ({ errorCode }) => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const { RESET_STEPPER } = useStepperCtxActions();

  const handleTryAgain = () => {
    RESET_STEPPER();
  };

  useEffect(() => {
    scrollTo();
  }, []);

  return (
    <Box className={styles.wrapper} direction="column" align="center">
      <Box className={styles.container} direction="column" align="center">
        <Image name="general/error" className={styles.icon} alt="" />

        <AText
          className={styles.margin}
          size="xl"
          breed="BU"
          color="state_error"
        >
          {t('stepper.error.title')}
        </AText>
        <AText color="po_txt_color_1" size="m" align="center">
          {t(`accountingMessages.${errorCode}`)}
        </AText>

        <Box
          className={styles.buttonGroup}
          direction="column"
          align="center"
          justify="center"
          gap="ms"
        >
          {!isLoggedIn && (
            <Button
              onClick={handleTryAgain}
              className={styles.submitButton}
              size="xl"
              type="submit"
            >
              {t('stepper.tryAgain')}
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default ErrorMessage;
