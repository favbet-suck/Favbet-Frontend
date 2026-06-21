import { useConfig } from '@namespace/cms';
import DocumentInformation from './DocumentInformation';
import Wrapper from './Wrapper';

const ProfileDocuments = ({ id, classNames = {} }) => {
  const { config } = useConfig(id);
  return (
    <Wrapper>
      <DocumentInformation
        showDocumentsInfo={true}
        config={config}
        classNames={classNames}
      />
    </Wrapper>
  );
};

export default ProfileDocuments;
