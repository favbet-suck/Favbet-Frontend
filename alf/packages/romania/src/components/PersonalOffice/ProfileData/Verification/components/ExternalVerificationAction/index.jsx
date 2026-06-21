import { useCallback } from 'react';
import { Box, Button } from '@alf/uikit';
import { useConfirmDocuments } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import {
  VERIFICATION_RESULT_ACCEPTED,
  VERIFICATION_RESULT_REJECTED
} from '../../constants';

import styles from './index.module.css';

export const ExternalVerificationAction = () => {
  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();

  const redirectUrl = window.location.href;
  const { isFetching, fetchKycaidFormUrl } = useConfirmDocuments({
    urlSuccess: `${redirectUrl}?verificationResult=${VERIFICATION_RESULT_ACCEPTED}`,
    urlFailure: `${redirectUrl}?verificationResult=${VERIFICATION_RESULT_REJECTED}`
  });

  const handleVerify = useCallback(async () => {
    const url = await fetchKycaidFormUrl();

    await logAmplitude({
      actionName: LOG_ACTIONS.VERIFICATION_CLICK,
      attributes: { verification_type: 'bank_id' }
    });

    if (url) {
      window.location.href = url;
    }
  }, [fetchKycaidFormUrl, logAmplitude]);

  return (
    <Box className={styles.form} flexBasis="100%">
      <Button
        fullWidth={true}
        processing={isFetching}
        onClick={handleVerify}
        size="m"
        align="center"
      >
        {t('web.documents.verification.buttons.submit')}
      </Button>
    </Box>
  );
};
