import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import AdditionalDocumentsFormTitle from './AdditionalDocumentsFormTitle';
import RequiredDocuments from './RequiredDocuments';
import UploadFiles from './UploadFiles';

import styles from './index.module.css';

const AdditionalDocumentsForm = ({
  documents,
  email,
  additionalInfoRequestedNoEmail,
  type = 'default'
}) => {
  const { t } = useI18n();

  const isManualType = type === 'manual';

  const isUploadMode = Boolean(documents?.length);

  const title = isUploadMode ? (
    <AText
      color="po_txt_color_1"
      breed="B"
      transform="uppercase"
      size="m"
      align="center"
    >
      {t(
        isManualType
          ? 'web.personaloffice.additionaldocs.title'
          : 'personalOffice.documents.additionalInformation.title'
      )}
    </AText>
  ) : (
    <AdditionalDocumentsFormTitle
      isManualType={isManualType}
      email={email}
      additionalInfoRequestedNoEmail={additionalInfoRequestedNoEmail}
    />
  );

  return (
    <Box direction="column" align="center">
      {title}

      {isUploadMode && (
        <RequiredDocuments
          className={styles.requiredDocuments}
          items={documents}
          isManualType={isManualType}
        />
      )}

      {isUploadMode && <UploadFiles />}
    </Box>
  );
};

export default AdditionalDocumentsForm;
