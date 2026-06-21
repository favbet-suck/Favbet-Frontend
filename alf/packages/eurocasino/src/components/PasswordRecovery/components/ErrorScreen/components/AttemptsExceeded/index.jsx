import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useStepperCtxActions, useStepperCtxStore } from '@namespace/common';
import { getDurationFromMillis } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { formatPhone } from '../../../../utils/formatPhone';
import { Alternate } from '../../../RecoveryByPhone/Step2/Alternate';
import { useTimer } from '../../../Timer';

import styles from './index.module.css';

export const AttemptsExceeded = () => {
  const { t } = useI18n();
  const { lobby, forgotPassword } = useGeneralRoutes();
  const { push } = useHistory();

  const formData = useStepperCtxStore('formData');
  const { phone, expiration } = formData;
  const { RESET_STEPPER } = useStepperCtxActions();

  const handleLogin = useCallback(() => {
    push(lobby);
  }, [lobby, push]);

  const handleTryEmail = useCallback(() => {
    RESET_STEPPER();
    push(`${forgotPassword}?tab=0`);
  }, [forgotPassword, push]);

  const timer = useTimer({ defaultValue: expiration, onExpired: handleLogin });

  return (
    <Box direction="column" align="center" className={styles.wrapper}>
      <AText
        data-role="header-title"
        size="m"
        color="txt_color_1"
        align="center"
        breed="RU"
        className={styles.title}
      >
        {t('web.forgotpassword.phone.blocktitle')}
      </AText>
      <Box className={styles.textContainer} direction="column" align="center">
        <AText size="m" color="txt_color_1" align="center" breed="R">
          {t('web.forgotpassword.phone.blockinfo', [formatPhone(phone.number)])}
        </AText>

        <AText
          color="po_txt_color_1"
          breed="B"
          size="2xl"
          className={styles.timer}
        >
          {getDurationFromMillis(timer, 'hh:mm:ss')}
        </AText>
      </Box>

      <Alternate
        onAction={handleTryEmail}
        dividerReverse={true}
        buttonText="web.forgotpassword.phone.buttonemail"
        buttonProps={{
          intent: 'primary',
          actionType: 'color1'
        }}
      />
      <Button
        intent="tertiary"
        actionType="color1"
        onClick={handleLogin}
        size="xl"
        className={styles.buttonLogin}
      >
        {t('web.forgotpassword.phone.buttonlogin')}
      </Button>
    </Box>
  );
};
