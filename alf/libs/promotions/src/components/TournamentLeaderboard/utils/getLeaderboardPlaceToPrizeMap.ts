import { range } from 'lodash-es';
import { LeaderboardPrize } from '../../../store/types';

// TODO: possible to move on formatters lvl
// from [{ prizeTranslationKey: 'qwe.qwe', placeFrom: 1, placeTo: 1 }] to -> { 1: 'qwe.qwe' }
export const getLeaderboardPlaceToPrizeMap = (
  leaderboardPrizes: LeaderboardPrize[]
): { [key: number]: string | number } => {
  const leaderboardPlaceToPrizeMap: { [key: number]: string | number } = {}; // Index signature

  for (const leaderboardPrize of leaderboardPrizes) {
    for (const leaderBoardPlace of range(
      leaderboardPrize.placeFrom,
      leaderboardPrize.placeTo + 1
    )) {
      leaderboardPlaceToPrizeMap[leaderBoardPlace] =
        leaderboardPrize.prizeTranslationKey || leaderboardPrize.title || 0;
    }
  }

  return leaderboardPlaceToPrizeMap;
};
