import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

const ExternalVarificationAction = ({
  size = 'l',
  dataGmt = '',
  'data-role': dataRole = '',
  isDisabled = false,
  onClick,
  processing,
  iconStyles
}) => {
  const { t } = useI18n();

  return (
    <>
      <Button
        fullWidth={true}
        onClick={onClick}
        data-gmt={dataGmt}
        data-role={dataRole}
        intent="primary"
        actionType="color3"
        size={size}
        processing={processing}
        disabled={isDisabled}
      >
        <Icon
          className={iconStyles}
          color="btn_primary_txt_color_3"
          name="icons/general/action/photo"
          size="s"
        />
        {t('personalOffice.documents.verification.makePhoto')}
      </Button>

      <Box top="s" bottom="s">
        <AText size="s" color="po_txt_color_3" align="center">
          {t('personalOffice.documents.verification.makePhotoInfo')}
        </AText>
      </Box>
    </>
  );
};

export default ExternalVarificationAction;
