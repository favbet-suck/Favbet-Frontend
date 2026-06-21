import { useReferenceState } from '@namespace/common';
import { useDocumentsStatus } from '@namespace/user/src/store';
import ProfileDocumentsForm from '../../../common/ProfileDocumentsForm';
import { DOCUMENT_STATUSES } from '../../../constants';

const ProfileDocumentsFormWrapper = ({
  onStepSuccess,
  documentDateValidationMap,
  defaultCitizenshipCountry = '',
  disabledCitizenship = false,
  ...rest
}) => {
  const { status, isEmptyDocument, document } = useDocumentsStatus();
  useReferenceState();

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
