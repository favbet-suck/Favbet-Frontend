import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

export const NotFoundLabel = () => {
  const { t } = useI18n();

  return (
    <Box justify="center" padding="ms">
      <AText breed="B" size="xl" color="txt_color_2">
        {t('casinoGames.searchPopup.emptyState.title')}
      </AText>
    </Box>
  );
};
