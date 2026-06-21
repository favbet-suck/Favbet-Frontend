/* eslint-disable react/no-array-index-key */
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useGamesStore } from '@namespace/games/src/store'; // TODO: remove direct import after games migrated to TS completely and games.d.ts is deleted
import { CamelizedHallOfFameWin } from '@namespace/games/src/types'; // TODO: remove direct import after games migrated to TS completely and games.d.ts is deleted
import { HallOfFameCardTop3Win } from './HallOfFameCardTop3Win';
import { HallOfFameWinCardRegular } from './HallOfFameWinCardRegular';

import styles from './index.module.css';

type HallOfFameWinsProps = {
  activeMonthWins: CamelizedHallOfFameWin[] | undefined;
};

export const HallOfFameWins = ({ activeMonthWins }: HallOfFameWinsProps) => {
  const games = useGamesStore((store) => store.games);
  const { launchIdToGameId, data: gamesList } = games;

  const top3Wins = activeMonthWins?.slice(0, 3);
  const restWins = activeMonthWins?.slice(3);

  return (
    <Box className={styles.wrapper} direction="column" gap="ms">
      <Box
        gap="m"
        className={styles.top3WinsWrapper}
        align="center"
        justify="center"
      >
        {top3Wins?.map((win, index) => (
          <HallOfFameCardTop3Win
            className={clsx(
              top3Wins?.length < 3 && styles.top3WinsWrapperUnder3
            )}
            key={`${win.userId}_${win.walletAmount}_${index}`}
            win={win}
            place={index + 1}
            game={gamesList[launchIdToGameId[win.internalGameId]]}
          />
        ))}
      </Box>

      <Box direction="column" gap="xs">
        {restWins?.map((win, index) => (
          <HallOfFameWinCardRegular
            key={`${win.userId}_${win.walletAmount}_${index}`}
            win={win}
            place={index + 4}
            game={gamesList[launchIdToGameId[win.internalGameId]]}
          />
        ))}
      </Box>
    </Box>
  );
};
