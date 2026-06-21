import { useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useComponentConfig } from '@namespace/cms';
import { useIsLoggedIn, useUserInfoLoaded } from '@namespace/user/src/store';
import { IS_USE_PLEX_API } from '../../constants';
import { gamesStoreActions, useGamesStore } from '../../store';
import { CasinoTypeUnion } from '../../types';
import { useCasinoSettings } from '../useCasinoSettings';
import { useGetLoadFeedGamesCallback } from '../useGetLoadFeedGamesCallback';

const { GET_RECOMMENDED_GAMES_LIST, RESET_RECOMMENDED_GAMES_LIST } =
  gamesStoreActions;

export const useLoadRecommendedGames = ({
  casinoType,
  feedName,
  limit,
  shouldLoadRecommendedCategory = false
}: {
  casinoType: CasinoTypeUnion;
  feedName?: string;
  limit?: number;
  shouldLoadRecommendedCategory?: boolean;
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const recommendedGames = useGamesStore('recommendedGames');
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const recommendedGamesIsLoaded =
    recommendedGames[suggesterServiceEntityName]?.isLoaded;
  const isLoggedIn = useIsLoggedIn();
  const { showRecommendedCategory } = useComponentConfig();

  const fetchGamesPlex = useGetLoadFeedGamesCallback();
  const { userInfoLoaded } = useUserInfoLoaded();

  useEffect(() => {
    (async () => {
      if (
        userInfoLoaded &&
        isLoggedIn &&
        !recommendedGamesIsLoaded &&
        (showRecommendedCategory || shouldLoadRecommendedCategory) &&
        !isLoading
      ) {
        setIsLoading(true);

        const gamesLaunchIds = await GET_RECOMMENDED_GAMES_LIST(
          suggesterServiceEntityName
        );

        if (IS_USE_PLEX_API && !isEmpty(gamesLaunchIds)) {
          fetchGamesPlex({
            filter: { launchId: gamesLaunchIds.slice(0, limit), limit },
            feedName,
            dontUseGamesStorage: true
          });
        }
        setIsLoading(false);
      }
    })();
  }, [
    userInfoLoaded,
    isLoggedIn,
    recommendedGamesIsLoaded,
    suggesterServiceEntityName,
    showRecommendedCategory,
    fetchGamesPlex,
    feedName
  ]);

  useEffect(() => {
    // reset recommended after leaving casino section to refetch each time user visits casino
    return () => {
      RESET_RECOMMENDED_GAMES_LIST(suggesterServiceEntityName);
    };
  }, [suggesterServiceEntityName]);
};
