import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import RequiredDocuments from './RequiredDocuments';
import UploadFiles from './UploadFiles';

import styles from './index.module.css';

const AdditionalDocumentsForm = ({ documents, email }) => {
  const { t } = useI18n();

  const isUploadMode = Boolean(documents.length);
  const title = isUploadMode ? (
    <AText
      color="po_txt_color_1"
      breed="B"
      transform="uppercase"
      size="m"
      align="center"
    >
      {t('personalOffice.documents.additionalInformation.title')}
    </AText>
  ) : (
    <AText color="po_txt_color_1" size="m" align="left" breed="B">
      {t('personalOffice.documents.additionalInformation.titleOther', [email])}
    </AText>
  );

  return (
    <Box direction="column" align="center">
      {title}

      {isUploadMode && (
        <RequiredDocuments
          className={styles.requiredDocuments}
          items={documents}
        />
      )}

      {isUploadMode && <UploadFiles isSubmitDisabled={!documents.length} />}
    </Box>
  );
};

export default AdditionalDocumentsForm;
