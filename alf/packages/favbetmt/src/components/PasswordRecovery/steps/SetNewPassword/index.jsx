import { useCallback } from 'react';
import { CancelButton } from '@namespace/auth';
import { useStepperCtxStore } from '@namespace/common';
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
      try {
        await setNewPassword({
          token,
          password: newPassword
        });
        onStepSuccess();
      } catch (error) {
        const pds = 'pds_-';
        const responseErrorCode = error.errorCode?.startsWith(pds)
          ? error.errorCode.replace(pds, '')
          : error.errorCode;
        onStepError({
          errorCode: Math.abs(responseErrorCode)
        });
      }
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
