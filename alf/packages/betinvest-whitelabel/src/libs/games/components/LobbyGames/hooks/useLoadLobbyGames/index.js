import {
  CASINO_TYPE,
  useGetFeedName,
  useLoadFavoritesList,
  useLoadFeedProviders,
  useLoadLiveRtpGames,
  usePragmaticData
} from '@namespace/games';
import { LOBBY_GAMES_SECTION_COUNT } from '../../../../constants';
import { useLoadCategories } from '../useLoadCategories';

export const useLoadLobbyGames = (config) => {
  const { casinoType, categoriesIds = ['hot', 'test'] } = config;

  const feedName = useGetFeedName(casinoType);

  useLoadFeedProviders({ feedName, casinoType, limit: 1 });

  const isCategoriesLoaded = useLoadCategories({
    feedName,
    categories: categoriesIds,
    casinoType,
    limit: LOBBY_GAMES_SECTION_COUNT
  });

  usePragmaticData({
    isCategoriesLoaded,
    casinoType: CASINO_TYPE.CASINO_LIVE
  });

  useLoadFavoritesList(casinoType, feedName);
  useLoadLiveRtpGames(feedName, casinoType, LOBBY_GAMES_SECTION_COUNT);

  return { isLoaded: isCategoriesLoaded, categoriesIds };
};
