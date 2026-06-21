import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const TeasersHeader = () => {
  const { t } = useI18n();
  const { preMatchSport } = useGeneralRoutes();

  return (
    <Box justify="between" align="center" className={styles.header}>
      <AText size="xl" breed="B" component={LocalizedLink} to={preMatchSport}>
        {t('web.games.widget.teasers')}
      </AText>
      <Button
        size="xs"
        actionType="color2"
        className={styles.allButton}
        component={LocalizedLink}
        to={preMatchSport}
      >
        <AText size="s" breed="BU">
          {t('casinoGames.carousel.all')}
        </AText>
      </Button>
    </Box>
  );
};
