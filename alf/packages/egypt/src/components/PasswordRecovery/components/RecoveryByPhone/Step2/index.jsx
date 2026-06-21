import { useCallback, useState } from 'react';
import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import { useHistory } from '@namespace/router';
import { AUTH_METHOD_TYPES, AUTH_METHODS } from '../../../../../constants/auth';
import { Alternate } from './Alternate';
import { VerificationCodeForm } from './VerificationCodeForm';

import styles from './index.module.css';

export const Step2 = ({
  onStepSuccess,
  onStepError,
  onGoFirst,
  setFormData
}) => {
  const [isExpired, setIsExpired] = useState(false);

  const { push } = useHistory();
  const { forgotPassword } = useGeneralRoutes();
  const formData = useStepperCtxStore('formData');

  const handleExpired = useCallback(() => {
    setIsExpired(true);
  }, []);

  const handleGoFirst = useCallback(
    ({ tab } = {}) => {
      onGoFirst();
      push(`${forgotPassword}?tab=${tab}`);
    },
    [forgotPassword, onGoFirst, push]
  );

  const handleTryAgain = useCallback(() => {
    handleGoFirst({ tab: AUTH_METHODS[AUTH_METHOD_TYPES.PHONE] });
  }, [handleGoFirst]);

  return (
    <Box direction="column" gap="m" top="m" className={styles.step}>
      <VerificationCodeForm
        isExpired={isExpired}
        expiration={formData.expiration}
        onExpired={handleExpired}
        onGoFirst={handleGoFirst}
        onSetFormData={setFormData}
        phoneNumber={formData.phone?.number}
        onSuccess={onStepSuccess}
        onError={onStepError}
      />
      {isExpired && <Alternate onAction={handleTryAgain} />}
    </Box>
  );
};
