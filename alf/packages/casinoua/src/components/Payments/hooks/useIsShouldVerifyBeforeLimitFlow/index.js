import { DOCUMENT_STATUSES, useStatuses } from '@namespace/account';
import { useOtherSettings } from '@namespace/cms';

const useIsShouldVerifyBeforeLimitFlow = () => {
  const { documentStatusFormatStatus: userStatus } = useStatuses({
    isRepeatedSensitive: true
  });
  const { isVerificationBeforeLimitFlow, isDepositFreeRegistrationFlow } =
    useOtherSettings();

  if (!isVerificationBeforeLimitFlow || isDepositFreeRegistrationFlow) {
    return false;
  }

  const depositAllowedStatuses = [
    DOCUMENT_STATUSES.VERIFIED,
    DOCUMENT_STATUSES.REPEATED_VERIFICATION_REQUIRED
  ];

  return !depositAllowedStatuses.includes(userStatus);
};

export default useIsShouldVerifyBeforeLimitFlow;
