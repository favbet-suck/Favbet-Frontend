import { useEffect } from 'react';
import { Box } from '@alf/uikit';
import {
  DOCUMENT_STATUSES,
  PersonalOfficeUserName,
  PersonalOfficeWrapper,
  useStatuses
} from '@namespace/account';
import { Support } from '@namespace/auth';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import {
  clearSearchParams,
  useHistory,
  useSearchParams
} from '@namespace/router';
import { isRepeatedVerificationRequired } from '@namespace/user';
import { useUserOptions, useUserStore } from '@namespace/user/src/store';
import PersonalData from './PersonalData';
import { VerificationForm } from './VerificationForm';
import VerificationStatusContainer from './VerificationStatusContainer';

import styles from './index.module.css';

const ProfileData = () => {
  const { replace } = useHistory();
  const { t } = useI18n();
  const accountStatuses = useStatuses();
  const { firstName, lastName, middleName, email } = useUserStore([
    'firstName',
    'lastName',
    'middleName',
    'email'
  ]);

  const {
    uploadAdditionalInfoDocTypes = [],
    reverificationDueDate = 0,
    additionalInfoDocTypeOther = null
  } = useUserOptions([
    'uploadAdditionalInfoDocTypes',
    'reverificationDueDate',
    'additionalInfoDocTypeOther'
  ]);

  const { registration } = useOtherSettings();
  const { navigateBalanceOnCompletion } = registration ?? {};

  const shouldShowRepeatedVerificationRequiredMessage =
    isRepeatedVerificationRequired(accountStatuses);

  const { successNotification } = useNotifications();

  const { isRedirectedAfterVerification } = useSearchParams();
  const { fundsBonusList, mandatoryLimit, deposit } = useGeneralRoutes();

  useEffect(() => {
    if (isRedirectedAfterVerification) {
      if (accountStatuses.isNeedSetupLimits) {
        successNotification(t('web.verification.success.toast.inlimits'));
        replace(mandatoryLimit);
        return;
      }

      if (accountStatuses.isPassportVerifiedByRisk) {
        const redirectPage = navigateBalanceOnCompletion
          ? fundsBonusList
          : deposit;

        const successMessage = navigateBalanceOnCompletion
          ? 'web.verification.success.toast.approved.inbonuses'
          : 'web.verification.success.toast.approved.indeposit';

        successNotification(t(successMessage));
        replace(redirectPage);
        return;
      }

      successNotification(t('web.verification.success.toast.inprofile'));
      clearSearchParams();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const isVerifiedUser =
    accountStatuses.documentStatusFormatStatus === DOCUMENT_STATUSES.VERIFIED;
  return (
    <Box
      direction="column"
      component={PersonalOfficeWrapper}
      className={styles.profileData}
      hideUserName={true}
    >
      <VerificationStatusContainer
        isVerifiedUser={isVerifiedUser}
        email={email}
        showInfoMessage={
          accountStatuses.isNotVerified ||
          shouldShowRepeatedVerificationRequiredMessage
        }
        statuses={accountStatuses}
        uploadAdditionalInfoDocTypes={uploadAdditionalInfoDocTypes}
        shouldShowRepeatedVerificationRequiredMessage={
          shouldShowRepeatedVerificationRequiredMessage
        }
        reverificationDueDate={reverificationDueDate}
        additionalInfoDocTypeOther={additionalInfoDocTypeOther}
      />
      {accountStatuses.isPassportVerifiedByRisk &&
        !accountStatuses.repeatedVerificationRequired &&
        !isVerifiedUser && (
          <PersonalOfficeUserName
            firstName={firstName}
            lastName={lastName}
            middleName={middleName}
            userNameClassName={styles.userName}
          />
        )}
      {(accountStatuses.isNotVerified ||
        (accountStatuses.repeatedVerificationRequired &&
          accountStatuses.isPassportVerifiedByRisk)) && <VerificationForm />}
      <PersonalData isVerifiedUser={isVerifiedUser} />
      <Box className={styles.supportContainer}>
        <Support className={styles.support} />
      </Box>
    </Box>
  );
};

export default ProfileData;
