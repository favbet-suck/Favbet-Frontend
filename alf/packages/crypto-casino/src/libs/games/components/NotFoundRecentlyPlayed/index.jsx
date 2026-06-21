import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { RECENTLY_PLAYED_CATEGORY } from '@namespace/games';
import { NoData } from '../../../../components/common/NoData';
import { GamesHeader } from '../GamesSection/GamesHeader';

import styles from './index.module.css';

export const NotFoundRecentlyPlayed = () => {
  const { title } = RECENTLY_PLAYED_CATEGORY;
  const { lobby } = useGeneralRoutes();

  return (
    <Box direction="column" className={styles.general}>
      <GamesHeader title={title} />
      <NoData
        image="general/star_shape"
        titleKey="web.games.recentlyPlayed.nogame.title"
        hintKey="web.games.recentlyPlayed.nogame.hint"
        buttonHint="web.games.recentlyPlayed.nogame.button"
        compensateHeight="b-spacing-xxl"
        actionUrl={lobby}
      />
    </Box>
  );
};
