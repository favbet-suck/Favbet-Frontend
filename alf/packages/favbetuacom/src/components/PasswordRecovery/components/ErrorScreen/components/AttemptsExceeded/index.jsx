import { useCallback } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useStepperCtxActions, useStepperCtxStore } from '@namespace/common';
import { getDurationFromMillis } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { formatPhone } from '../../../../utils/formatPhone';
import { useTimer } from '../../../Timer';

import styles from './index.module.css';

export const AttemptsExceeded = () => {
  const { t } = useI18n();

  const formData = useStepperCtxStore('formData');
  const { phone, expiration } = formData;
  const { GO_FIRST_STEP, SET_ERROR_CODE } = useStepperCtxActions();

  const { forgotPassword } = useGeneralRoutes();
  const { push } = useHistory();

  const onEmailButtonClick = useCallback(() => {
    GO_FIRST_STEP();
    SET_ERROR_CODE('', false);
    push(`${forgotPassword}?tab=${0}`);
  }, [forgotPassword, push]);

  const timer = useTimer({
    defaultValue: expiration,
    onExpired: onEmailButtonClick
  });

  return (
    <Box direction="column" align="center" className={styles.wrapper}>
      <AText
        data-role="header-title"
        className={styles.header}
        color="txt_color_3"
        align="center"
        breed="BU"
      >
        {t('web.forgotpassword.phone.blocktitle')}
      </AText>

      <Box className={styles.container} direction="column" align="center">
        <AText
          className={styles.infoText}
          color="po_txt_color_3"
          align="center"
        >
          {t('web.forgotpassword.phone.blockinfo', [formatPhone(phone.number)])}
        </AText>

        <AText color="po_txt_color_1" breed="B" size="xl">
          {getDurationFromMillis(timer, 'hh:mm:ss')}
        </AText>
      </Box>

      <Button
        onClick={onEmailButtonClick}
        className={styles.loginButton}
        size="xl"
      >
        {t('web.forgotpassword.phone.buttonemail')}
      </Button>
    </Box>
  );
};
