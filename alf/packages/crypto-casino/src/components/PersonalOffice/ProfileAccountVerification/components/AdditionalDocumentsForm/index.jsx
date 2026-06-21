import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import RequiredDocuments from './RequiredDocuments';
import UploadFiles from './UploadFiles';

import styles from './index.module.css';

const AdditionalDocumentsForm = ({ documents }) => {
  const { t } = useI18n();

  return (
    <Box direction="column" align="center">
      <AText
        component="p"
        color="po_txt_color_1"
        breed="B"
        transform="uppercase"
        size="l"
        align="center"
      >
        {t('personalOffice.documents.additionalInformation.title')}
      </AText>

      <RequiredDocuments
        className={styles.requiredDocuments}
        items={documents}
      />

      <UploadFiles isSubmitDisabled={!documents.length} />
    </Box>
  );
};

export default AdditionalDocumentsForm;
