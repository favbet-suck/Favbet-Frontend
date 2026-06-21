import { Box } from '@alf/uikit';
import { DOCUMENT_STATUSES } from '../../constants';
import StatusAdditionalInformation from './StatusAdditionalInformation';
import StatusNotVerified from './StatusNotVerified';
import StatusPending from './StatusPending';
import StatusVerified from './StatusVerified';

const keyMap = {
  [DOCUMENT_STATUSES.VERIFIED]: StatusVerified,
  [DOCUMENT_STATUSES.PENDING]: StatusPending,
  [DOCUMENT_STATUSES.NOT_VERIFIED]: StatusNotVerified,
  [DOCUMENT_STATUSES.ADDITIONAL_INFORMATION]: StatusAdditionalInformation
};

const StatusInformation = ({ document }) => {
  const { status = '' } = document;

  return <Box>{keyMap[status] ? keyMap[status]() : null}</Box>;
};

export default StatusInformation;
