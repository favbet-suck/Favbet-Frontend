import { Box } from '@alf/uikit';
import { AccountStatusBar, DOCUMENT_STATUSES } from '@namespace/account';
import { VerificationInfoMessage } from './VerificationInfoMessage';

import styles from './index.module.css';

const formatValueKeyPrefix = (status) =>
  status === DOCUMENT_STATUSES.REPEATED_VERIFICATION_REQUIRED
    ? 'web.personaloffice.documents.status.'
    : 'web.profiledocuments.status.';

const formatStatus = (status) =>
  status === DOCUMENT_STATUSES.REPEATED_VERIFICATION_REQUIRED
    ? 'repeat'
    : status;

const VerificationStatusContainer = ({
  statuses,
  email,
  reverificationDueDate
}) => {
  const { isAdditionalInformationRequired } = statuses;
  const gap = isAdditionalInformationRequired ? '0' : 'm';

  return (
    <Box className={styles.profileDataHeader} direction="column">
      <Box direction="column" gap={gap}>
        <VerificationInfoMessage
          statuses={statuses}
          email={email}
          reverificationDueDate={reverificationDueDate}
        />

        <AccountStatusBar
          labelKey="web.personaloffice.documents.documentsstatus"
          valueKeyPrefix={formatValueKeyPrefix(
            statuses.documentStatusFormatStatus
          )}
          statusBarClassName={styles.statusBar}
          status={formatStatus(statuses.documentStatusFormatStatus)}
          labelProps={{
            breed: 'B',
            color: 'po_txt_color_1'
          }}
          statuses={statuses}
        />
      </Box>
    </Box>
  );
};

export default VerificationStatusContainer;
