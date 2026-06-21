import { useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { HALL_OF_FAME_WINS_AMOUNT } from '@namespace/games';
import { useLoadHallOfFame } from '@namespace/games/src/hooks'; // TODO: remove direct import after games migrated to TS completely and games.d.ts is deleted
import { useGamesStore } from '@namespace/games/src/store'; // TODO: remove direct import after games migrated to TS completely and games.d.ts is deleted
import { HallOfFameEmptyList } from './HallOfFameEmptyList';
import { HallOfFameHeader } from './HallOfFameHeader';
import { HallOfFameSkelet } from './HallOfFameSkelet';
import { HallOfFameWins } from './HallOfFameWins';

import styles from './index.module.css';

export const HallOfFame = () => {
  const games = useGamesStore((store) => store.games);
  const { hallOfFameData, isLoaded } = useLoadHallOfFame();
  const { launchIdToGameId, data: gamesList } = games;
  const [activeMonth, setActiveMonth] = useState<string>();
  const { months: monthsData } = hallOfFameData || {};

  const isCurrentMonthWins =
    activeMonth === monthsData?.[monthsData.length - 1]?.month;

  const activeMonthWins = monthsData?.find(
    (month) => month.month === activeMonth
  )?.wins;

  // filter out wins with non-existing game only for current month (business requirement)
  const filteredActiveMonthWins = (
    isCurrentMonthWins
      ? activeMonthWins?.filter(
          (win) => gamesList[launchIdToGameId[win.internalGameId]]
        )
      : activeMonthWins
  )?.slice(0, HALL_OF_FAME_WINS_AMOUNT);

  const isLoading = !isLoaded;
  const isEmptyList = isLoaded && isEmpty(filteredActiveMonthWins);

  const handleMonthChangeClick = (month: string) => {
    setActiveMonth(month);

    logAction(LOG_ACTIONS.HALL_OF_FAME_MONTH_BUTTON_CLICK);
  };

  useEffect(() => {
    if (isEmpty(monthsData) || activeMonth) {
      return;
    }

    setActiveMonth(monthsData?.[monthsData.length - 1]?.month);
  }, [activeMonth, monthsData]);

  if (isLoading) {
    return <HallOfFameSkelet className={styles.wrapper} />;
  }

  if (isEmptyList) {
    return (
      <Box className={styles.wrapper} direction="column" gap="ms">
        <HallOfFameHeader
          monthsData={monthsData}
          activeMonth={activeMonth}
          onActiveMonthChange={handleMonthChangeClick}
        />
        <HallOfFameEmptyList />
      </Box>
    );
  }

  return (
    <Box className={styles.wrapper} direction="column" gap="ms">
      <HallOfFameHeader
        monthsData={monthsData}
        activeMonth={activeMonth}
        onActiveMonthChange={handleMonthChangeClick}
      />
      <HallOfFameWins
        key={activeMonth}
        activeMonthWins={filteredActiveMonthWins}
      />
    </Box>
  );
};
