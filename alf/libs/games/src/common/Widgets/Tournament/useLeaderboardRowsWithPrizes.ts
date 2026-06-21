import { useMemo } from 'react';
import { getLeaderboardPlaceToPrizeMap } from '@namespace/promotions';
import type { LeaderboardPrize } from '@namespace/promotions/src/store/types';
import type { Leaderboard } from '@namespace/promotions/src/tournamentsLeaderboardsStore/types';

export const useLeaderboardRowsWithPrizes = (
  leaderboard: Leaderboard[] | undefined | null = [],
  leaderboardPrizes: LeaderboardPrize[] = []
) => {
  const placeToPrizeMap = useMemo(() => {
    return getLeaderboardPlaceToPrizeMap(leaderboardPrizes);
  }, [leaderboardPrizes]);

  return useMemo(() => {
    return leaderboard?.map((item) => ({
      ...item,
      prize: placeToPrizeMap[item.place]
    }));
  }, [leaderboard, placeToPrizeMap]);
};
