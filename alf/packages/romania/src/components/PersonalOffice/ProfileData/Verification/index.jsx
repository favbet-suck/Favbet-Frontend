import { useEffect } from 'react';
import { Box } from '@alf/uikit';
import {
  AdditionalDocumentsForm,
  PersonalOfficeUserName,
  useStatuses
} from '@namespace/account';
import { useDidUpdateEffect } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { useSearchParams } from '@namespace/router';
import { ExternalVerificationAction } from './components/ExternalVerificationAction';
import VerificationStatusContainer from './components/VerificationStatusContainer';
import { clearSearchParams } from './utils/clearSearchParams';
import {
  VERIFICATION_RESULT_ACCEPTED,
  VERIFICATION_RESULT_REJECTED
} from './constants';

import styles from './index.module.css';

export const Verification = ({
  email,
  firstName,
  lastName,
  middleName,
  additionalInfoDocTypesToUpload,
  reverificationDueDate
}) => {
  const { t } = useI18n();
  const accountStatuses = useStatuses();
  const { isAdditionalInformationRequired } = accountStatuses;
  const { verificationResult = '' } = useSearchParams();
  const { successNotification, errorNotification } = useNotifications();
  const { customNotification } = useNotifications();

  const gap = isAdditionalInformationRequired ? '0' : 'm';

  useDidUpdateEffect(() => {
    if (accountStatuses.isPassportVerifiedByRisk) {
      successNotification(t('web.verification.toasters.approved'));
    }
  }, [accountStatuses.isPassportVerifiedByRisk]);

  useEffect(() => {
    if (verificationResult) {
      clearSearchParams();

      if (verificationResult === VERIFICATION_RESULT_REJECTED) {
        errorNotification(t('web.verification.toasters.rejected'));
      } else if (verificationResult === VERIFICATION_RESULT_ACCEPTED) {
        customNotification({
          notificationType: NOTIFICATION_TYPES.DOCUMENTS_UPLOADED,
          timeout: null
        });
      }
    }
  }, [
    customNotification,
    errorNotification,
    successNotification,
    t,
    verificationResult
  ]);

  const shouldShowExternalVerificationAction =
    accountStatuses.isNotVerified ||
    (accountStatuses.repeatedVerificationRequired &&
      accountStatuses.isPassportVerifiedByRisk);

  return (
    <Box direction="column" gap={gap} bottom="l">
      <VerificationStatusContainer
        email={email}
        statuses={accountStatuses}
        uploadAdditionalInfoDocTypes={additionalInfoDocTypesToUpload}
        reverificationDueDate={reverificationDueDate}
      />

      {accountStatuses.isPassportVerifiedByRisk && (
        <PersonalOfficeUserName
          firstName={firstName}
          lastName={lastName}
          middleName={middleName}
          userNameClassName={styles.userName}
          userNameTextColor="po_txt_color_1"
          userNameIconColor="po_txt_color_1"
        />
      )}

      {shouldShowExternalVerificationAction && <ExternalVerificationAction />}

      {isAdditionalInformationRequired && (
        <AdditionalDocumentsForm
          documents={additionalInfoDocTypesToUpload}
          titleSize="m"
        />
      )}
    </Box>
  );
};
