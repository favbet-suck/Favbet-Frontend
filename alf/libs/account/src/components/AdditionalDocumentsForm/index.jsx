import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import RequiredDocuments from './RequiredDocuments';
import UploadFiles from './UploadFiles';

import styles from './index.module.css';

const AdditionalDocumentsForm = ({
  documents,
  shouldRedirect = true,
  titleSize = 'l'
}) => {
  const { t } = useI18n();
  const isUploadMode = Boolean(documents.length);
  const title = isUploadMode
    ? t('personalOffice.documents.additionalInformation.title')
    : t('personalOffice.documents.additionalInformation.titleOther');

  return (
    <Box direction="column" align="center">
      <AText
        component="p"
        color="po_txt_color_1"
        breed="B"
        transform="uppercase"
        size={titleSize}
        align="center"
      >
        {title}
      </AText>

      {isUploadMode && (
        <RequiredDocuments
          className={styles.requiredDocuments}
          items={documents}
        />
      )}

      {isUploadMode && (
        <UploadFiles
          isSubmitDisabled={!documents.length}
          shouldRedirect={shouldRedirect}
        />
      )}
    </Box>
  );
};

export default AdditionalDocumentsForm;
