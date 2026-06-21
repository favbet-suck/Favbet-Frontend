import { useCallback, useEffect } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { scrollTo } from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

const RecoveryMessages = ({ message = '' }) => {
  const { t } = useI18n();
  const errorCode = useStepperCtxStore('errorCode');
  const { isDesktop } = useDeviceStore();
  const { home, login } = useGeneralRoutes();
  const { push } = useHistory();
  const goLogin = useCallback(() => push(login), []);

  useEffect(() => {
    scrollTo();
  }, []);

  return (
    <Box className={styles.wrapper} direction="column" align="center">
      <Box className={styles.container} direction="column" align="center">
        <Image
          name={`general/${errorCode ? 'error' : 'done'}`}
          alt={errorCode ? 'error' : 'success'}
          width="80px"
          height="80px"
          className={clsx(
            styles.icon,
            errorCode ? styles.iconError : styles.iconSuccess
          )}
        />
        <Box margin="0 0 m 0" direction="column" gap="s" align="center">
          <AText
            size="xl"
            breed="BU"
            color={errorCode ? 'txt_error' : 'accent_color_2'}
          >
            {t(`stepper.${errorCode ? 'error' : 'success'}`)}
          </AText>
          {message && (
            <AText color="txt_color_1" breed="R" size="m">
              {t(message)}
            </AText>
          )}
          <AText color="txt_color_1" breed="R" size="m" align="center">
            {errorCode ? (
              <Box component={AText} direction="column">
                <AText color="txt_color_1" breed="R" size="m">
                  {t('passwordRecovery.errorText.1')}
                </AText>
                <AText color="txt_color_1" breed="R" size="m">
                  {t('passwordRecovery.errorText.2')}
                </AText>
              </Box>
            ) : (
              t('passwordRecovery.successfulChangedPassword')
            )}
          </AText>
        </Box>
        <Box
          direction="column"
          align="center"
          justify="center"
          top="xl"
          gap="m"
          className={styles.buttonGroup}
        >
          <Button
            onClick={goLogin}
            size={isDesktop ? 'l' : 'xl'}
            actionType="color1"
            className={styles.buttonGroup}
            type="submit"
          >
            {t(`stepper.${errorCode ? 'tryAgain' : 'login'}`)}
          </Button>
          {!errorCode && (
            <Button
              component={LocalizedLink}
              to={home}
              size={isDesktop ? 'l' : 'xl'}
              actionType="color2"
              className={styles.buttonGroup}
            >
              {t(`stepper.goToMain`)}
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default RecoveryMessages;
