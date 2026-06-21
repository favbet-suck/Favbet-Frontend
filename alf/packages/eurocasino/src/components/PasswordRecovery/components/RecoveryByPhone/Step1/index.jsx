import { useCallback } from 'react';
import { Box } from '@alf/uikit';
import { CancelButton } from '@namespace/auth';
import { useI18n } from '@namespace/i18n';
import { PhoneNumberForm } from './PhoneNumberForm';

import styles from './index.module.css';

export const Step1 = ({
  onStepSuccess,
  onStepError,
  setFormData,
  onGoFirst,
  initialValue
}) => {
  const { t } = useI18n();

  const handleError = useCallback(
    ({ errorCode, form }) => {
      if (form) {
        setFormData(form);
      }

      onStepError({ errorCode, error: true });
    },
    [setFormData, onStepError]
  );

  return (
    <Box direction="column" gap="m" className={styles.step}>
      <PhoneNumberForm
        onSuccess={onStepSuccess}
        onError={handleError}
        initialValue={initialValue}
      />

      <CancelButton
        className={styles.backButton}
        onCancel={onGoFirst}
        label={t('web.forgotpassword.phone.buttoncancel')}
      />
    </Box>
  );
};
