import { isEmpty } from 'lodash-es';
import { createSelector } from 'reselect';
import { IS_USE_PLEX_API } from '../../../constants';
import { useGamesSelector } from '../../store';
import { GamesStorageType } from '../../types';
import {
  mapAndFilterGameLaunchIds,
  selectFeedByFeedName,
  selectLaunchIdToGameId
} from '../helpers';

const selectDynamicCategories = (state: GamesStorageType) =>
  state.dynamicCategories.wagerSlotGames;

export const selectRecommendedGamesIds = (feedName: string) =>
  createSelector(
    [
      selectLaunchIdToGameId,
      (state) => selectFeedByFeedName(state, feedName),
      selectDynamicCategories
    ],
    (launchIdToGameId, gamesFeed, wagerSlotGames) => {
      if (IS_USE_PLEX_API) {
        if (isEmpty(wagerSlotGames)) {
          return [];
        }

        const wagerSlotsGamesLaunchIds = wagerSlotGames?.ids || [];

        return wagerSlotsGamesLaunchIds
          .map((gameLaunchId) => launchIdToGameId[gameLaunchId])
          .filter(Boolean);
      }

      if (!gamesFeed?.isLoaded || isEmpty(wagerSlotGames)) {
        return [];
      }

      const wagerSlotsGamesLaunchIds = wagerSlotGames?.ids || [];

      return mapAndFilterGameLaunchIds(
        wagerSlotsGamesLaunchIds,
        launchIdToGameId,
        gamesFeed.gamesIds || []
      );
    }
  );

export const useGetWagerSlotsGamesIds = (feedName: string) => {
  return useGamesSelector(selectRecommendedGamesIds, [feedName]);
};
