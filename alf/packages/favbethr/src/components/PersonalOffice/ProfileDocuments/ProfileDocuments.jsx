import { Box } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useMainDocument } from '@namespace/user/src/store';
import { ProfileDocumentsForm } from './forms/documents/ProfileDocumentsForm';

const DocumentsForm = () => {
  // FYI documents always array, so while we don't have cases with multiple documents,
  // take first array item
  const { documentNumber } = useMainDocument();
  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      <ProfileDocumentsForm disabled={true} documentNumber={documentNumber} />
    </Box>
  );
};

export default DocumentsForm;
