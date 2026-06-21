import { useCallback, useState } from 'react';
import { SuccessTextComponent } from '@alf/uikit';
import { useStepperCtxStore } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { forgotPasswordSendEmail } from '../../api';
import CancelButton from '../CancelButton';
import EnterSecretQuestion from '../EnterSecretQuestion';

import styles from './index.module.css';

const CheckSecretQuestionSendEmail = ({ onGoFirst, onStepError }) => {
  const formData = useStepperCtxStore('formData');
  const { question = '', answer = '', token = '' } = formData;

  const { t } = useI18n();

  const [successText, setSuccessText] = useState(null);

  const handleSubmit = useCallback(
    async ({ secretAnswer }) => {
      onStepError({ errorCode: '' });
      await forgotPasswordSendEmail({
        question,
        answer: secretAnswer,
        token
      })
        .then(
          ({ response }) =>
            response && setSuccessText('passwordRecovery.sendEmail.success')
        )
        .catch(({ errorCode: stepErrorCode }) =>
          onStepError({ error: true, errorCode: stepErrorCode })
        );
    },
    [question, token, setSuccessText, onStepError]
  );

  return (
    <div className={styles.step}>
      {successText ? (
        <SuccessTextComponent text={t(successText)} />
      ) : (
        <>
          <EnterSecretQuestion
            secretAnswer={answer}
            secretQuestion={question}
            onSuccess={handleSubmit}
          />
          <CancelButton onCancel={onGoFirst} />
        </>
      )}
    </div>
  );
};

export default CheckSecretQuestionSendEmail;
