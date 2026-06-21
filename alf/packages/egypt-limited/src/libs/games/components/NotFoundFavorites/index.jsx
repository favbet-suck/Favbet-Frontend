import { Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { FAVORITE_CATEGORY } from '@namespace/games';
import { NoData } from '../../../../components/common/NoData';
import { GamesHeader } from '../GamesSection/GamesHeader';

import styles from './index.module.css';

export const NotFoundCategory = ({ category = FAVORITE_CATEGORY }) => {
  const { title, id } = category;

  const { games } = useGeneralRoutes();

  return (
    <Box direction="column" className={styles.general}>
      <GamesHeader title={title} />
      <NoData
        image="general/empty_favorites"
        titleKey={`web.games.${id}.nogame.title`}
        hintKey={`web.games.${id}.nogame.hint`}
        buttonHint={`web.games.${id}.nogame.button`}
        topSpacing="b-spacing-xxl"
        bottomSpacing="b-spacing-xxl"
        actionUrl={games}
      />
    </Box>
  );
};
