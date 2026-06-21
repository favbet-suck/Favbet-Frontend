import { useCallback, useEffect } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import {
  Header,
  useStepperCtxActions,
  useStepperCtxStore
} from '@namespace/common';
import { scrollTo } from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from './index.module.css';

const RecoveryMessages = ({ header, message = '' }) => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const errorCode = useStepperCtxStore('errorCode');
  const { RESET_STEPPER } = useStepperCtxActions();
  const { home, login } = useGeneralRoutes();
  const { push } = useHistory();

  const actionButton = useCallback(() => {
    if (errorCode) {
      RESET_STEPPER();
    } else {
      push(login);
    }
  }, [errorCode]);

  useEffect(() => {
    scrollTo();
  }, []);

  return (
    <Box className={styles.wrapper} direction="column" align="center">
      <Box className={styles.container} direction="column" align="center">
        {errorCode && <Header header={header} className={styles.header} />}
        <Image
          name={`general/${errorCode ? 'error' : 'success'}`}
          className={styles.icon}
          alt=""
        />
        {!errorCode && (
          <AText
            className={styles.margin}
            size="l"
            breed="B"
            color="txt_color_3"
          >
            {t('stepper.success')}
          </AText>
        )}
        {message && (
          <AText color="txt_color_3" size="m" align="center">
            {t(message)}
          </AText>
        )}
        {errorCode && (
          <AText color="po_txt_color_1" size="m" align="center">
            {t(`accountingMessages.${errorCode}`)}
          </AText>
        )}
        <Box
          className={styles.buttonGroup}
          direction="column"
          align="center"
          justify="center"
          gap="ms"
        >
          {!isLoggedIn && (
            <Button
              onClick={actionButton}
              className={styles.submitButton}
              size="xl"
              type="submit"
            >
              {t(`stepper.${errorCode ? 'tryAgain' : 'login'}`)}
            </Button>
          )}
          <LocalizedLink to={home} className={styles.homeLink}>
            <AText color="btn_quaternary_color_3" size="m" breed="BU">
              {t('stepper.homeLink')}
            </AText>
          </LocalizedLink>
        </Box>
      </Box>
    </Box>
  );
};

export default RecoveryMessages;
