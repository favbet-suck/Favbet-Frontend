import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

const generalTextProps = {
  breed: 'B',
  size: 'm',
  align: 'center'
};

const UploadFilesSecondaryTitle = ({
  hasSizeLimitError: showSizeLimitError,
  hasCountLimitError
}) => {
  const { t } = useI18n();

  const showCountLimitError = !showSizeLimitError && hasCountLimitError;

  if (showSizeLimitError) {
    return (
      <AText {...generalTextProps} color="state_error">
        {t('personalOffice.documents.additionalInformation.error.tooBig')}
      </AText>
    );
  }

  if (showCountLimitError) {
    return (
      <AText {...generalTextProps} color="state_error">
        {t('web.personaloffice.documents.additionalInformation.error.15files')}
      </AText>
    );
  }

  return (
    <AText {...generalTextProps} color="po_txt_color_1">
      {t('personalOffice.documents.additionalInformation.restriction')}
    </AText>
  );
};

export default UploadFilesSecondaryTitle;
