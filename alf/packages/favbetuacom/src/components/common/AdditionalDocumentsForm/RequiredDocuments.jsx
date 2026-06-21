import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

const RequiredDocuments = ({ items, className }) => {
  const { t } = useI18n();

  return (
    <Box
      component="ul"
      direction="column"
      top="m"
      bottom="0"
      padding="0 0 0 0"
      className={className}
    >
      {items.map((i) => (
        <AText key={i} component="li" size="m" color="po_txt_color_1">
          {t(`personalOffice.documents.additionalInformation.docType.${i}`)}
        </AText>
      ))}
    </Box>
  );
};

export default RequiredDocuments;
