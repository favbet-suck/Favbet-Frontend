import { DOCUMENT_STATUSES, EmptyProfile } from '@namespace/account';
import { useReferenceState } from '@namespace/common';
import { useDocumentsStatus, useUserStore } from '@namespace/user/src/store';
import ProfileDocumentsForm from './components/ProfileDocumentsForm';

const ProfileDocumentsFormWrapper = ({
  onStepSuccess,
  documentDateValidationMap,
  defaultCitizenshipCountry = '',
  disabledCitizenship = false,
  ...rest
}) => {
  const { status, isEmptyDocument, document } = useDocumentsStatus();
  useReferenceState();
  const isDefaultRegisteredUser = useUserStore('isDefaultRegisteredUser');

  if (isDefaultRegisteredUser) {
    return <EmptyProfile />;
  }

  return (
    <ProfileDocumentsForm
      config={rest}
      onSuccess={onStepSuccess}
      documentDateValidationMap={documentDateValidationMap}
      defaultCitizenshipCountry={defaultCitizenshipCountry}
      disabledCitizenship={disabledCitizenship}
      isDisabled={!isEmptyDocument}
      document={document}
      hideButton={
        status === DOCUMENT_STATUSES.PENDING ||
        status === DOCUMENT_STATUSES.ADDITIONAL_INFORMATION
      }
    />
  );
};

export default ProfileDocumentsFormWrapper;
