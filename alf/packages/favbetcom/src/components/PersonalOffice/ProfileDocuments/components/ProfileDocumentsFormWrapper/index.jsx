import { DOCUMENT_STATUSES, EmptyProfile } from '@namespace/account';
import { useReferenceState } from '@namespace/common';
import { SHORT_REGISTER_USER_DATA } from '@namespace/user';
import { useDocumentsStatus, useUserStore } from '@namespace/user/src/store';
import ProfileDocumentsForm from './components/ProfileDocumentsForm';

const ProfileDocumentsFormWrapper = ({
  onStepSuccess,
  documentDateValidationMap,
  defaultCitizenshipCountry = '',
  disabledCitizenship = false,
  ...rest
}) => {
  const { isDefaultRegisteredUser, question } = useUserStore([
    'isDefaultRegisteredUser',
    'question'
  ]);
  const isPersonalDataMissed =
    question === 'null' || question === SHORT_REGISTER_USER_DATA.secretQuestion;

  const { status, isEmptyDocument, document } = useDocumentsStatus();

  useReferenceState();

  const showEmptyProfile = isPersonalDataMissed || isDefaultRegisteredUser;

  if (showEmptyProfile) {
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
