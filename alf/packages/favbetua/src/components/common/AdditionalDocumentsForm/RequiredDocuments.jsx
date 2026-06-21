import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

const RequiredDocuments = ({ items, isManualType, className }) => {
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
      {items.map((item) => (
        <AText
          key={isManualType ? item.id : item}
          component="li"
          size="m"
          color="po_txt_color_1"
        >
          {t(
            isManualType
              ? `web.personaloffice.additionaldocs.doc${item.id}`
              : `personalOffice.documents.additionalInformation.docType.${item}`
          )}
          {item?.extraData ? ` ${item.extraData}` : null}
        </AText>
      ))}
    </Box>
  );
};

export default RequiredDocuments;
