import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';

export const VerificationFormLabel = ({ text, image, icon, color }) => {
  const { t } = useI18n();

  return (
    <Box justify="between" align="center">
      <Box direction="column">
        <AText color="po_txt_color_1" size="m" breed="B">
          {t(text)}
        </AText>
      </Box>
      <Box>
        {image && <Image name={image} height="32px" alt={t(text)} />}
        {icon && <Icon name={icon} size="xl" alt={t(text)} color={color} />}
      </Box>
    </Box>
  );
};
