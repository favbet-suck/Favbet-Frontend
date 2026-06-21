import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

export const DefaultScreen = () => {
  const { t } = useI18n();

  return (
    <Box
      direction="column"
      align="center"
      gap="ms"
      top="lg"
      style={{ marginBottom: '90px' }}
    >
      <Image
        name="sport-search-placeholder"
        alt="icon"
        height="140"
        width="140"
      />
      <Box direction="column" align="center">
        <AText size="l" color="po_txt_color_1" breed="R" align="center">
          {t('sportsbooksearch.searchPopup.placeholder.1')}
        </AText>
        <AText size="l" color="po_txt_color_1" breed="R" align="center">
          {t('sportsbooksearch.searchPopup.placeholder.2')}
        </AText>
      </Box>
    </Box>
  );
};
