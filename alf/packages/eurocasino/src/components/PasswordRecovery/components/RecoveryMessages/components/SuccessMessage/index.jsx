import { useCallback, useEffect } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';

import styles from '../../index.module.css';

const SuccessMessage = () => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const { login, home } = useGeneralRoutes();
  const { push } = useHistory();

  const handleLogin = useCallback(() => {
    push(login);
  }, [login, push]);

  useEffect(() => {
    scrollTo();
  }, []);

  return (
    <Box className={styles.wrapper} direction="column" align="center">
      <Box className={styles.container} direction="column" align="center">
        <Image name="general/success" className={styles.icon} alt="" />

        <AText
          className={styles.margin}
          size="xl"
          breed="BU"
          color="state_success"
        >
          {t('stepper.success')}
        </AText>
        <AText color="txt_color_1" size="m" breed="R" align="center">
          {t('stepper.success.info')}
        </AText>

        <Box
          className={styles.buttonGroup}
          direction="column"
          align="center"
          justify="center"
          gap="ms"
        >
          {!isLoggedIn ? (
            <Button
              onClick={handleLogin}
              className={styles.submitButton}
              size="xl"
              type="submit"
            >
              {t('stepper.login')}
            </Button>
          ) : (
            <LocalizedLink to={home} className={styles.homeLink}>
              <AText color="btn_quaternary_color_3" size="m" breed="BU">
                {t('stepper.homeLink')}
              </AText>
            </LocalizedLink>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default SuccessMessage;
