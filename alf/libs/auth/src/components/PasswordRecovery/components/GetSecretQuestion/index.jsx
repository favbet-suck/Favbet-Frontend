import { useCallback } from 'react';
import { Box } from '@alf/uikit';
import { useStepperCtxStore } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { getSecretQuestion } from '../../api';
import CancelButton from '../CancelButton';
import EnterEmail from '../EnterEmail';

import styles from './index.module.css';

const SendCodeToEmail = ({ onStepSuccess, onStepError, onGoFirst }) => {
  const { language } = useI18n();

  const { formData, errorCode } = useStepperCtxStore(['formData', 'errorCode']);
  const { email = '' } = formData;

  const handleSubmit = useCallback(
    async ({ email: userEmail, captcha }) => {
      await getSecretQuestion({
        email: userEmail,
        cap: captcha,
        lang: language
      })
        .then(({ response }) =>
          onStepSuccess({ ...response, email: userEmail })
        )
        .catch(({ errorCode: stepErrorCode }) =>
          onStepError({ errorCode: stepErrorCode })
        );
    },
    [language, onStepSuccess, onStepError]
  );

  return (
    <Box direction="column" className={styles.step}>
      <EnterEmail
        email={email}
        withCaptcha={true}
        onSuccess={handleSubmit}
        errorCode={errorCode}
      />
      <CancelButton className={styles.backButton} onCancel={onGoFirst} />
    </Box>
  );
};

export default SendCodeToEmail;
