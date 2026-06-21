import { isEmpty } from 'lodash-es';
import { createSelector } from 'reselect';
import {
  IS_USE_PLEX_API,
  LOBBY_LIVE_RTP_GAMES_AMOUNT
} from '../../../constants';
import { useGamesSelector } from '../../store';
import { GamesStorageType } from '../../types';
import {
  mapAndFilterGameLaunchIds,
  selectFeedByFeedName,
  selectLaunchIdToGameId
} from '../helpers';

export const selectLiveRtpGames = (state: GamesStorageType) =>
  state.dynamicCategories.liveRtpGames;

const selectLiveRtpMixedGamesIds = (feedName: string) =>
  createSelector(
    [
      selectLaunchIdToGameId,
      (state) => selectFeedByFeedName(state, feedName),
      selectLiveRtpGames
    ],
    (launchIdToGameId, gamesFeed, liveRtpGames) => {
      if (IS_USE_PLEX_API) {
        if (isEmpty(liveRtpGames)) {
          return [];
        }
        const prepareGames = (gamesIdsList: (string | number)[]) =>
          gamesIdsList
            .map((gameLaunchId) => launchIdToGameId[gameLaunchId])
            .filter(Boolean);

        return prepareGames(liveRtpGames.mixed || []).slice(
          0,
          LOBBY_LIVE_RTP_GAMES_AMOUNT
        );
      }

      if (!gamesFeed?.isLoaded || isEmpty(liveRtpGames)) {
        return [];
      }

      return mapAndFilterGameLaunchIds(
        liveRtpGames.mixed || [],
        launchIdToGameId,
        gamesFeed.gamesIds || []
      ).slice(0, LOBBY_LIVE_RTP_GAMES_AMOUNT);
    }
  );

export const useGetLiveRtpMixedGamesIds = ({
  feedName
}: {
  feedName: string;
}) => {
  return useGamesSelector(selectLiveRtpMixedGamesIds, [feedName]);
};
