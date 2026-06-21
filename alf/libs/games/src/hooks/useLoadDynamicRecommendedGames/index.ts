import { useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useIsLoggedIn, useUserInfoLoaded } from '@namespace/user/src/store';
import { IS_USE_PLEX_API } from '../../constants';
import { gamesStoreActions, useGetIsRecommendedGamesLoaded } from '../../store';
import { CasinoTypeUnion } from '../../types';
import { useGetLoadFeedGamesCallback } from '../useGetLoadFeedGamesCallback';

const { GET_RECOMMENDED_GAMES_LIST } = gamesStoreActions;

type UseLoadDynamicRecommendedGames = (params: {
  feedName: string;
  limit?: number;
  casinoType: CasinoTypeUnion;
}) => void;

export const useLoadDynamicRecommendedGames: UseLoadDynamicRecommendedGames = ({
  feedName,
  limit,
  casinoType
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const isLoggedIn = useIsLoggedIn();
  const { dynamicRecommendedCategory = {} } = useOtherSettings();
  const {
    [casinoType]: {
      suggesterServiceEntityName = '',
      showDynamicRecommendedCategory = false
    } = {}
  } = dynamicRecommendedCategory;

  const recommendedGamesIsLoaded = useGetIsRecommendedGamesLoaded(
    suggesterServiceEntityName
  );

  const fetchGamesPlex = useGetLoadFeedGamesCallback();
  const { userInfoLoaded } = useUserInfoLoaded();

  useEffect(() => {
    (async () => {
      if (
        showDynamicRecommendedCategory &&
        isLoggedIn &&
        !recommendedGamesIsLoaded &&
        !isLoading &&
        suggesterServiceEntityName &&
        userInfoLoaded
      ) {
        setIsLoading(true);
        const gamesLaunchIds = await GET_RECOMMENDED_GAMES_LIST(
          suggesterServiceEntityName
        );

        if (IS_USE_PLEX_API && !isEmpty(gamesLaunchIds)) {
          fetchGamesPlex({
            filter: { launchId: gamesLaunchIds.slice(0, limit), limit },
            feedName
          });
        }
        setIsLoading(false);
      }
    })();
  }, [
    recommendedGamesIsLoaded,
    suggesterServiceEntityName,
    fetchGamesPlex,
    feedName,
    isLoggedIn,
    showDynamicRecommendedCategory,
    userInfoLoaded
  ]);
};
