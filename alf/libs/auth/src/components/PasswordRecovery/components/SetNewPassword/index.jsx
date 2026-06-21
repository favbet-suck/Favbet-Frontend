import { useCallback } from 'react';
import { useStepperCtxStore } from '@namespace/common';
import usePasswordRecovery from '../../../../hooks/usePasswordRecovery';
import CancelButton from '../CancelButton';
import NewPassword from '../NewPassword';

import styles from './index.module.css';

const SetNewPassword = ({ onStepSuccess, onGoFirst, onStepError }) => {
  const { formData, errorCode } = useStepperCtxStore(['formData', 'errorCode']);
  const { question = '', answer = '', token = '' } = formData;

  const { cancel, savePassword } = usePasswordRecovery(
    onStepSuccess,
    onGoFirst
  );

  const onSubmit = useCallback(
    (data) => {
      savePassword({
        ...data,
        answer,
        question,
        token
      }).catch(({ errorCode: stepErrorCode }) =>
        onStepError({ errorCode: stepErrorCode })
      );
    },
    [savePassword, question, answer, token, onStepError]
  );

  return (
    <div className={styles.step}>
      <NewPassword onSuccess={onSubmit} errorCode={errorCode} />
      <CancelButton onCancel={cancel} />
    </div>
  );
};

export default SetNewPassword;
