import { useCallback, useEffect } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

const RecoveryMessages = ({ message = '' }) => {
  const { t } = useI18n();
  const errorCode = useStepperCtxStore('errorCode');
  const { login } = useGeneralRoutes();
  const { push } = useHistory();
  const goLogin = useCallback(() => push(login), []);

  useEffect(() => {
    scrollTo();
  }, []);

  return (
    <Box className={styles.wrapper} direction="column" align="center">
      <Box className={styles.container} direction="column" align="center">
        <Image
          name={`general/${errorCode ? 'error' : 'success'}`}
          alt={errorCode ? 'error' : 'success'}
          width="120px"
          height="120px"
          className={clsx(
            styles.icon,
            errorCode ? styles.iconError : styles.iconSuccess
          )}
        />
        <Box direction="column" gap="s" align="center">
          <AText
            size="xl"
            breed="BU"
            color={errorCode ? 'txt_error' : 'state_success'}
          >
            {t(`stepper.${errorCode ? 'error' : 'success'}`)}
          </AText>
          {message && (
            <AText color="txt_color_1" breed="R" size="m" align="center">
              {t(message)}
            </AText>
          )}

          <AText color="txt_color_1" breed="R" size="m" align="center">
            {errorCode ? (
              <Box component={AText} direction="column">
                <AText color="txt_color_1" breed="R" size="m" align="center">
                  {t('passwordRecovery.errorText.1')}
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
          top="lg"
          gap="m"
          className={styles.buttonGroup}
        >
          <Button
            onClick={goLogin}
            size="l"
            actionType="color1"
            className={styles.buttonGroup}
            type="submit"
          >
            {t(`stepper.${errorCode ? 'tryAgain' : 'login'}`)}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default RecoveryMessages;
