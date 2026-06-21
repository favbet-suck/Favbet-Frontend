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
  initialValue = ''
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
    <Box direction="column" gap="ms" className={styles.step}>
      <PhoneNumberForm
        initialValue={initialValue}
        onSuccess={onStepSuccess}
        onError={handleError}
      />

      <CancelButton
        className={styles.backButton}
        onCancel={onGoFirst}
        label={t('web.forgotpassword.phone.buttoncancel')}
        redirectToRegister={true}
      />
    </Box>
  );
};
