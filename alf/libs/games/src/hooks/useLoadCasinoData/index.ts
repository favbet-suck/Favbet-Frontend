import { IS_USE_PLEX_API } from '../../constants';
import { CasinoTypeUnion } from '../../types';
import { useFailedToLoadErrorNotification } from '../useFailedToLoadErrorNotification';
import { useGetRandomGamePopupConfig } from '../useGetRandomGamePopupConfig';
import { useLoadCasinoCollectionData } from '../useLoadCasinoCollectionData';
import { useLoadCasinoFeed } from '../useLoadCasinoFeed';
import { useLoadDynamicRecommendedGames } from '../useLoadDynamicRecommendedGames';
import { useLoadFavoritesList } from '../useLoadFavoritesList';
import { useLoadFeedProviders } from '../useLoadFeedProviders';
import { useLoadLiveRtpGames } from '../useLoadLiveRtpGames';
import { useLoadRecentlyPlayed } from '../useLoadRecentlyPlayed';
import { useLoadRecommendedGames } from '../useLoadRecommendedGames';
import { useLoadRecommendedProviders } from '../useLoadRecommendedProviders';
import { useLoadWagerSlotsGames } from '../useLoadWagerSlotsGames';
import { useResetDataOnLangPlatformChange } from '../useResetDataOnLangPlatformChange';

export const useLoadCasinoDataOld = ({
  feedNames = '',
  casinoType,
  isRecentDataRequired
}: {
  feedNames: string;
  casinoType: CasinoTypeUnion;
  isRecentDataRequired?: boolean;
}) => {
  const randomGamePopupConfig = useGetRandomGamePopupConfig();

  useLoadCasinoFeed({ feedNames });

  useLoadCasinoCollectionData({ casinoType });

  useLoadFavoritesList(casinoType);
  useLoadRecentlyPlayed(casinoType, {
    isRecentDataRequired,
    isShowRecentlyPlayedCategoryByDefault:
      randomGamePopupConfig?.isEnabled &&
      randomGamePopupConfig?.allowedCasinoTypes?.includes(casinoType)
  });
  useLoadRecommendedGames({ casinoType });
  useLoadWagerSlotsGames();
  useLoadLiveRtpGames(feedNames);
  useLoadRecommendedProviders(casinoType);
  useLoadDynamicRecommendedGames({ feedName: feedNames, casinoType });
};

const useLoadCasinoDataPlex = ({
  feedNames = '',
  casinoType,
  limit,
  isRecentDataRequired
}: {
  feedNames: string;
  casinoType: CasinoTypeUnion;
  isRecentDataRequired?: boolean;
  limit?: number;
}) => {
  const errorCallback = useFailedToLoadErrorNotification();
  const randomGamePopupConfig = useGetRandomGamePopupConfig();

  useLoadCasinoFeed({ feedNames, limit, errorCallback });
  useLoadFeedProviders({ feedName: feedNames, limit: 1 });

  useLoadCasinoCollectionData({ casinoType, limit });

  useResetDataOnLangPlatformChange();

  useLoadFavoritesList(casinoType);
  useLoadRecentlyPlayed(casinoType, {
    feedName: feedNames,
    limit,
    isRecentDataRequired,
    isShowRecentlyPlayedCategoryByDefault:
      randomGamePopupConfig?.isEnabled &&
      randomGamePopupConfig?.allowedCasinoTypes?.includes(casinoType)
  });
  useLoadRecommendedGames({ casinoType, feedName: feedNames, limit });
  useLoadWagerSlotsGames(feedNames, limit);
  useLoadLiveRtpGames(feedNames, limit);
  useLoadRecommendedProviders(casinoType);
  useLoadDynamicRecommendedGames({ feedName: feedNames, limit, casinoType });
};

export const useLoadCasinoData = IS_USE_PLEX_API
  ? useLoadCasinoDataPlex
  : useLoadCasinoDataOld;
