import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { FAVORITE_CATEGORY } from '@namespace/games';
import { NoData } from '../../../../components/common/NoData';
import { GamesHeader } from '../GamesSection/GamesHeader';

import styles from './index.module.css';

export const NotFoundFavorites = () => {
  const { title } = FAVORITE_CATEGORY;
  const { lobby } = useGeneralRoutes();

  return (
    <Box direction="column" className={styles.general}>
      <GamesHeader title={title} />
      <NoData
        image="general/star_shape"
        titleKey="web.games.favorites.nogame.title"
        hintKey="web.games.favorites.nogame.hint"
        buttonHint="web.games.favorites.nogame.button"
        compensateHeight="b-spacing-xxl"
        actionUrl={lobby}
      />
    </Box>
  );
};
