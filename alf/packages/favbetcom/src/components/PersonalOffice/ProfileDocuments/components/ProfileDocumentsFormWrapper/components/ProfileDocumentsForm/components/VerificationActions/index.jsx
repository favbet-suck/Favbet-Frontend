import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { EXTERNAL, INTERNAL, useConfirmDocuments } from '@namespace/account';
import { useI18n } from '@namespace/i18n';
import { useAccountStatuses } from '@namespace/user/src/store';
import ExternalVerification from './ExternalVerificationAction';
import InternalVerification from './InternalVerificationAction';

import styles from './index.module.css';

export const isShowUploadFilesButton = ({
  isDocumentsUpload,
  verificationOption
}) => verificationOption.includes(INTERNAL) && !isDocumentsUpload;

const VerificationActions = ({
  size = 'l',
  dataGmt = '',
  'data-role': dataRole = '',
  isDisabled,
  onUploadFiles = () => {}
}) => {
  const { t } = useI18n();
  const {
    isFetching: isFetchingConfirmDocuments,
    fetchFormUrl,
    verificationOption
  } = useConfirmDocuments({ shouldFetchOptions: true });
  const { isDocumentsUpload = false } = useAccountStatuses();

  const handleExternalVerification = useCallback(async () => {
    const url = await fetchFormUrl();

    if (url) {
      window.open(url, '_self');
    }
  }, [fetchFormUrl]);

  if (!verificationOption) {
    return null;
  }

  const showMakePhotoButton = verificationOption.includes(EXTERNAL);
  const showUploadFilesButton =
    verificationOption.includes(INTERNAL) && !isDocumentsUpload;

  return (
    <Box top="m" direction="column" className={styles.wrap}>
      {showMakePhotoButton && (
        <ExternalVerification
          onClick={handleExternalVerification}
          data-gmt={dataGmt}
          data-role={dataRole}
          size={size}
          processing={isFetchingConfirmDocuments}
          isDisabled={isDisabled}
          iconStyles={styles.icon}
        />
      )}

      {showMakePhotoButton && showUploadFilesButton && (
        <Box bottom="s" direction="column">
          <AText size="s" color="po_txt_color_3" align="center">
            {t('personalOffice.documents.verification.or')}
          </AText>
        </Box>
      )}

      {showUploadFilesButton && (
        <InternalVerification
          onClick={onUploadFiles}
          iconStyles={styles.icon}
          data-gmt={dataGmt}
          data-role={dataRole}
          size={size}
          isDisabled={isDisabled}
        />
      )}
    </Box>
  );
};

export default VerificationActions;
