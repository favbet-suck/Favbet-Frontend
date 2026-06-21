import { useCallback } from 'react';
import { useStepperCtxStore } from '@namespace/common';
import { checkSecretAnswer } from '../../api';
import CancelButton from '../CancelButton';
import EnterSecretQuestion from '../EnterSecretQuestion';

import styles from './index.module.css';

const CheckSecretQuestion = ({ onStepSuccess, onStepError, onGoFirst }) => {
  const { formData, errorCode } = useStepperCtxStore(['formData', 'errorCode']);
  const { question = '', answer = '', token = '' } = formData;

  const handleSubmit = useCallback(
    async ({ secretAnswer }) => {
      await checkSecretAnswer({
        question,
        answer: secretAnswer,
        token
      })
        .then(({ response }) => onStepSuccess({ ...response }))
        .catch(
          ({ errorCode: stepErrorCode }) =>
            onGoFirst() || onStepError({ errorCode: stepErrorCode })
        );
    },
    [question, token, onStepSuccess, onGoFirst, onStepError]
  );

  return (
    <div className={styles.step}>
      <EnterSecretQuestion
        secretAnswer={answer}
        secretQuestion={question}
        onSuccess={handleSubmit}
        errorCode={errorCode}
      />
      <CancelButton onCancel={onGoFirst} />
    </div>
  );
};

export default CheckSecretQuestion;
