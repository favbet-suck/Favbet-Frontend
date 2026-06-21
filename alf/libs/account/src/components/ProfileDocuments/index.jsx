import { useConfig } from '@namespace/cms';
import DocumentInformation from './DocumentInformation';
import Wrapper from './Wrapper';

const VerificationDocuments = ({ id }) => {
  const { config } = useConfig(id);
  return (
    <Wrapper>
      <DocumentInformation config={config} />
    </Wrapper>
  );
};

export default VerificationDocuments;
