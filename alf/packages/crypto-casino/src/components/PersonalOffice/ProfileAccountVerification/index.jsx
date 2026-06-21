import { DOCUMENT_STATUSES, useStatuses } from '@namespace/account';
import { AccountVerification, AdditionalInformationRequired } from './pages';

const ProfileAccountVerification = () => {
  const { documentStatusFormatStatus } = useStatuses({
    isOtherSensitive: true
  });
  const VerificationComponent =
    documentStatusFormatStatus === DOCUMENT_STATUSES.NOT_VERIFIED
      ? AccountVerification
      : AdditionalInformationRequired;

  return <VerificationComponent status={documentStatusFormatStatus} />;
};

export default ProfileAccountVerification;
