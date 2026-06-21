import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

const AdditionalDocumentsFormTitle = ({
  isManualType,
  additionalInfoRequestedNoEmail,
  email
}) => {
  const { t } = useI18n();

  if (isManualType && additionalInfoRequestedNoEmail) {
    return (
      <AText color="po_txt_color_1" size="m" align="left" breed="B">
        {t('web.personaloffice.additionaldocs.info.manual.noemail')}
      </AText>
    );
  }

  return (
    <AText color="po_txt_color_1" size="m" align="left" breed="B">
      {t(
        isManualType
          ? 'web.personaloffice.additionaldocs.info.manual'
          : 'personalOffice.documents.additionalInformation.titleOther',
        [email]
      )}
    </AText>
  );
};

export default AdditionalDocumentsFormTitle;
