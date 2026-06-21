import { useCallback } from 'react';
import { CancelButton } from '@namespace/auth';
import { useStepperCtxStore } from '@namespace/common';
import { asyncAttempt } from '@namespace/helpers';
import { setNewPassword } from '@namespace/user';
import NewPassword from './Form';

import styles from './index.module.css';

const SetNewPassword = ({ onStepSuccess, onStepError, onGoFirst }) => {
  const {
    formData: { token = '' },
    errorCode
  } = useStepperCtxStore(['formData', 'errorCode']);

  const handleSubmit = useCallback(
    async ({ newPassword }) => {
      const [error] = await asyncAttempt(setNewPassword, {
        token,
        password: newPassword
      });

      if (error) {
        const pds = 'pds_-';
        const responseErrorCode = error.errorCode?.startsWith(pds)
          ? error.errorCode.replace(pds, '')
          : error.errorCode;
        onStepError({
          errorCode: Math.abs(responseErrorCode)
        });
      }

      onStepSuccess();
    },
    [token, onStepSuccess]
  );

  return (
    <div className={styles.step}>
      <NewPassword onSuccess={handleSubmit} errorCode={errorCode} />
      <CancelButton className={styles.backButton} onCancel={onGoFirst} />
    </div>
  );
};

export default SetNewPassword;
