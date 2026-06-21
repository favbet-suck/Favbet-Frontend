import { AText, Box } from '@alf/uikit';
import { FAVORITE_CATEGORY } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { GamesHeader } from '../GamesSection/GamesHeader';

import styles from './index.module.css';

type NotFoundFavoritesProps = {
  logo: string;
};

const NotFoundFavorites = ({ logo }: NotFoundFavoritesProps) => {
  const { t } = useI18n();
  const { title } = FAVORITE_CATEGORY;

  return (
    <Box direction="column" bottom="ms">
      <GamesHeader logo={logo} title={title} />
      <Box direction="column" align="center" flex="1">
        <Box direction="column" margin="0 0 m 0">
          <Box gap="xs" wrap={true} justify="center">
            <AText size="xl" breed="BU">
              {t('web.games.favorites.nogame.1')}
            </AText>
            <AText size="xl" breed="BU" color="txt_color_5">
              {t('web.games.favorites.nogame.2')}
            </AText>
          </Box>
          <Box justify="center">
            <AText size="xl" breed="BU">
              {t('web.games.favorites.nogame.3')}
            </AText>
          </Box>
        </Box>

        <Box>
          <Box className={styles.cardImages} />
          <AText breed="BU" color="accent_color_2" className={styles.prompt}>
            {t('web.games.favorites.nogame.hint')}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};

export default NotFoundFavorites;
