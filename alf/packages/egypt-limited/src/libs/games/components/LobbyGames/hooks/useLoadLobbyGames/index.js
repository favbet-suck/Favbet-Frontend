import {
  CASINO_TYPE,
  useGetFeedName,
  useIsFeedDataLoaded,
  useLoadFavoritesList,
  useLoadFeedProviders,
  useLoadLiveRtpGames,
  usePragmaticData
} from '@namespace/games';
import { LOBBY_GAMES_SECTION_COUNT } from '../../../../constants';

export const useLoadLobbyGames = (config) => {
  const { casinoType, categoriesIds = ['hot', 'test'] } = config;

  const feedName = useGetFeedName(casinoType);

  useLoadFeedProviders({ feedName, limit: 1 });

  const isCategoriesLoaded = useIsFeedDataLoaded(feedName);
  usePragmaticData({
    isCategoriesLoaded,
    casinoType: CASINO_TYPE.CASINO_LIVE
  });

  useLoadFavoritesList(casinoType, feedName);
  useLoadLiveRtpGames(feedName, LOBBY_GAMES_SECTION_COUNT);

  return { isLoaded: isCategoriesLoaded, categoriesIds };
};
