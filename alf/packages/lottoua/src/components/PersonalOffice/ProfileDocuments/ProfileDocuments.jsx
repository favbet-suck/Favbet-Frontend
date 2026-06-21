import {
  ProfileReadonlyDocuments,
  VerificationDocuments
} from '@namespace/account';
import { useDocumentsStatus } from '@namespace/user/src/store';
import ProfileDocumentsFormWrapper from './components/ProfileDocumentsFormWrapper';
import UploadDocumentsForm from './components/UploadDocumentsForm';

const ProfileDocuments = ({ id }) => {
  const { verified } = useDocumentsStatus();

  return verified ? (
    <ProfileReadonlyDocuments id={id} />
  ) : (
    <VerificationDocuments
      id={id}
      componentsMap={{
        documentForm: ProfileDocumentsFormWrapper,
        uploadForm: UploadDocumentsForm
      }}
    />
  );
};

export default ProfileDocuments;
