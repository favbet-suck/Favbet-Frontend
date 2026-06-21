import type { JSX } from 'react';
import { Box } from '@alf/uikit';
import { DOCUMENT_STATUSES, useStatuses } from '@namespace/account';
import { useUserOptions } from '@namespace/user/src/store';
import { AccountVerification } from './components/AccountVerification';
import { AdditionalDocumentsEmailOrPhone } from './components/AdditionalDocumentsEmailOrPhone';
import AdditionalDocumentsForm from './components/AdditionalDocumentsForm';
import { VerificationStatusInfo } from './components/VerificationStatusInfo';

import styles from './index.module.css';

const UserVerification = () => {
  const { uploadAdditionalInfoDocTypes = [] } = useUserOptions([
    'uploadAdditionalInfoDocTypes'
  ]);
  const { documentStatusFormatStatus: status } = useStatuses({
    isOtherSensitive: true
  });

  const contentByStatus: Record<string, JSX.Element | null> = {
    [DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_NOT_OTHER]: (
      <AdditionalDocumentsForm documents={uploadAdditionalInfoDocTypes} />
    ),
    [DOCUMENT_STATUSES.ADDITIONAL_DOCUMENT_REQUIRED_OTHER]: (
      <AdditionalDocumentsEmailOrPhone />
    ),
    [DOCUMENT_STATUSES.PENDING]: <AdditionalDocumentsEmailOrPhone />,
    [DOCUMENT_STATUSES.VERIFIED]: null
  };

  const content =
    contentByStatus[status] !== undefined ? (
      contentByStatus[status]
    ) : (
      <AccountVerification />
    );

  return (
    <Box direction="column" className={styles.wrapper}>
      <VerificationStatusInfo />
      <Box className={styles.divider} />
      {content && <Box top="m">{content}</Box>}
    </Box>
  );
};

export default UserVerification;
