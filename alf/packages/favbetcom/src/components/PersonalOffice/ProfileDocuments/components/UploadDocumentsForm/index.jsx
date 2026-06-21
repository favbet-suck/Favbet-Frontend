import { AText, Box, InfoMessage } from '@alf/uikit';
import { DOCUMENT_TYPES } from '@namespace/account';
import { useI18n } from '@namespace/i18n';
import { useMainDocument, useUserStore } from '@namespace/user/src/store';
import UploadFiles from './components/UploadFiles';

import styles from './index.module.css';

const UploadDocumentsForm = ({
  isUploadDocuments,
  allowedJumioUserIds = [],
  minFilesCount,
  maxFilesCount
}) => {
  const { t } = useI18n();
  const userId = useUserStore('id');
  const { documentTypeId } = useMainDocument();
  const IS_PASSPORT = documentTypeId === DOCUMENT_TYPES.PASSPORT;

  return (
    <Box
      direction="column"
      align="center"
      className={styles.uploadDocumentsWrapper}
    >
      <InfoMessage icon="info" className={styles.message}>
        <AText
          component="p"
          breed="R"
          size="s"
          color="po_txt_color_3"
          className={styles.messageText}
        >
          {IS_PASSPORT
            ? t('personalOffice.documents.verification.passportInfo')
            : t('personalOffice.documents.verification.cardInfo')}
        </AText>
      </InfoMessage>

      <Box className={styles.wrapper}>
        {(isUploadDocuments || allowedJumioUserIds.includes(userId)) && (
          <UploadFiles
            isPassport={IS_PASSPORT}
            minFilesCount={minFilesCount}
            maxFilesCount={maxFilesCount}
          />
        )}
      </Box>
    </Box>
  );
};

export default UploadDocumentsForm;
