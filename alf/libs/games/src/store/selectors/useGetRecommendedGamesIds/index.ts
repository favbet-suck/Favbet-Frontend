import { isEmpty } from 'lodash-es';
import { prop } from 'ramda';
import { createSelector } from 'reselect';
import {
  IS_USE_PLEX_API,
  LOBBY_RECOMMENDED_GAMES_AMOUNT
} from '../../../constants';
import { useGamesSelector } from '../../store';
import { GamesStorageType } from '../../types';
import {
  mapAndFilterGameLaunchIds,
  selectFeedByFeedName,
  selectLaunchIdToGameId
} from '../helpers';

const selectRecommendedGames = (state: GamesStorageType) =>
  prop('recommendedGames')(state);
const EMPTY_ARRAY: string[] = [];

export const selectRecommendedGamesIds = (
  entityName: string,
  feedName: string,
  maxGamesAmount: number
) =>
  createSelector(
    [
      selectLaunchIdToGameId,
      (state) => selectFeedByFeedName(state, feedName),
      selectRecommendedGames
    ],
    (launchIdToGameId, gamesFeed, recommendedGames) => {
      const recommendedGamesLaunchIds =
        recommendedGames?.[entityName]?.ids || [];
      if (IS_USE_PLEX_API) {
        if (isEmpty(recommendedGamesLaunchIds)) {
          return EMPTY_ARRAY;
        }

        return recommendedGamesLaunchIds
          .map((gameLaunchId) => launchIdToGameId[gameLaunchId])
          .filter(Boolean)
          .slice(0, maxGamesAmount);
      }

      if (!gamesFeed?.isLoaded) {
        return EMPTY_ARRAY;
      }
      if (!recommendedGamesLaunchIds.length) {
        return EMPTY_ARRAY;
      }

      return mapAndFilterGameLaunchIds(
        recommendedGamesLaunchIds,
        launchIdToGameId,
        gamesFeed.gamesIds || []
      ).slice(0, maxGamesAmount);
    }
  );

export const useGetRecommendedGamesIds = (
  entityName: string,
  feedName: string,
  maxGamesAmount: number = LOBBY_RECOMMENDED_GAMES_AMOUNT
) => {
  return useGamesSelector(selectRecommendedGamesIds, [
    entityName,
    feedName,
    maxGamesAmount
  ]);
};
