import { useCallback, useState } from 'react';
import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import { useHistory } from '@namespace/router';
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
  const { expiration, phone } = formData;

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
    handleGoFirst({ tab: 0 });
  }, [handleGoFirst]);

  return (
    <Box direction="column" gap="m" className={styles.step}>
      <VerificationCodeForm
        isExpired={isExpired}
        expiration={expiration}
        onExpired={handleExpired}
        onGoFirst={handleGoFirst}
        onSetFormData={setFormData}
        phoneNumber={phone.number}
        onSuccess={onStepSuccess}
        onError={onStepError}
      />
      {isExpired && <Alternate onAction={handleTryAgain} />}
    </Box>
  );
};
