import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import UploadFiles from './UploadFiles';

import styles from './index.module.css';

const AdditionalDocuments = ({ documents, email }) => {
  const { t } = useI18n();

  const isUploadMode = Boolean(documents.length);
  const title = isUploadMode
    ? t('personalOffice.documents.additionalInformation.title')
    : t('personalOffice.documents.additionalInformation.titleOther', [email]);

  return (
    <Box direction="column" align="center" bottom="l">
      <AText
        component="p"
        color="po_txt_color_1"
        breed="B"
        transform="uppercase"
        size="l"
        align="center"
      >
        {title}
      </AText>

      {isUploadMode && (
        <Box
          component="ul"
          direction="column"
          top="0"
          padding="0 0 0 m"
          className={styles.requiredDocuments}
        >
          {documents.map((i) => (
            <AText key={i} component="li" size="m" color="po_txt_color_1">
              {t(`personalOffice.documents.additionalInformation.docType.${i}`)}
            </AText>
          ))}
        </Box>
      )}

      {isUploadMode && <UploadFiles isSubmitDisabled={!documents.length} />}
    </Box>
  );
};

export default AdditionalDocuments;
