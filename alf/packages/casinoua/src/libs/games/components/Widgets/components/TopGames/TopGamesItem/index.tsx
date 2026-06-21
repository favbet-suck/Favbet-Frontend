import { forwardRef } from 'react';
import { Box } from '@alf/uikit';
import { WIDGET_TYPES } from '@namespace/games';
import { CasinoTypeUnion, INormalizedGame } from '@namespace/games/src/types';
import { GameItem } from '../../../../GameItem';
import { TopGamesNumber } from '../TopGamesNumber';

import styles from './index.module.css';

type TopGamesItemProps = {
  game: INormalizedGame;
  number: number;
  casinoType: CasinoTypeUnion;
};

export const TopGamesItem = forwardRef<HTMLDivElement, TopGamesItemProps>(
  ({ game, number, casinoType }, ref) => {
    return (
      <Box ref={ref} className={styles.wrapper}>
        <TopGamesNumber text={number} />
        <GameItem
          className={styles.gameItemWrapper}
          game={game}
          isWideGame={true}
          showTags={false}
          casinoType={casinoType}
          widgetType={WIDGET_TYPES.TOP_GAMES}
        />
      </Box>
    );
  }
);
