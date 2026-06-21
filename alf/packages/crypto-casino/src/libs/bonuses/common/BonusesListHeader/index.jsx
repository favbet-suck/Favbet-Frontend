import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

export const BonusesListHeader = ({ title }) => {
  const { t } = useI18n();

  return (
    <Box padding="0 0 s 0">
      <AText breed="BU" color="po_txt_color_1" size="l">
        {t(`header.${title}`)}
      </AText>
    </Box>
  );
};
