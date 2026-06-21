import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

const InternalVerificationAction = ({
  size = 'l',
  dataGmt = '',
  'data-role': dataRole = '',
  isDisabled = false,
  onClick = () => {},
  iconStyles
}) => {
  const { t } = useI18n();

  return (
    <>
      <Button
        fullWidth={true}
        actionType="color3"
        onClick={onClick}
        data-gmt={dataGmt}
        data-role={dataRole}
        size={size}
        intent="secondary"
        disabled={isDisabled}
      >
        <Icon
          className={iconStyles}
          color="btn_secondary_color_3"
          name="icons/general/action/upload"
          size="s"
        />
        {t('personalOffice.documents.verification.uploadImage')}
      </Button>

      <Box top="s" align="center" direction="column">
        <AText size="s" color="po_txt_color_3">
          {t('personalOffice.documents.verification.uploadImageInfo')}
        </AText>
      </Box>
    </>
  );
};

export default InternalVerificationAction;
