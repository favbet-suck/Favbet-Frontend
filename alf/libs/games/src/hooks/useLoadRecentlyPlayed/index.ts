import { useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useComponentConfig } from '@namespace/cms';
import { useIsLoggedIn, useUserInfoLoaded } from '@namespace/user/src/store';
import { IS_USE_PLEX_API } from '../../constants';
import { gamesStoreActions, useGamesStore } from '../../store';
import { CasinoTypeUnion } from '../../types';
import { useCasinoSettings } from '../useCasinoSettings';
import { useGetLoadFeedGamesCallback } from '../useGetLoadFeedGamesCallback';

const { GET_RECENTLY_PLAYED_LIST, RESET_RECENTLY_PLAYED_LIST } =
  gamesStoreActions;

type OptionsArgsType = {
  feedName?: string;
  limit?: number;
  isRecentDataRequired?: boolean;
  isShowRecentlyPlayedCategoryByDefault?: boolean;
};

export const useLoadRecentlyPlayed = (
  casinoType: CasinoTypeUnion,
  opts?: OptionsArgsType
) => {
  const {
    feedName = '',
    limit,
    isRecentDataRequired = true,
    isShowRecentlyPlayedCategoryByDefault = false
  } = opts ?? {};
  const [isLoading, setIsLoading] = useState(false);
  const [areRecentlyGamesLoaded, setAreRecentlyGamesLoaded] = useState(false);
  const recentlyPlayed = useGamesStore('recentlyPlayed');

  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);

  const recentlyGamesIsLoadedFromSuggester =
    recentlyPlayed[suggesterServiceEntityName]?.isLoaded;
  const isLoggedIn = useIsLoggedIn();
  const { showRecentlyPlayedCategory } = useComponentConfig();

  const fetchGamesPlex = useGetLoadFeedGamesCallback();
  const { userInfoLoaded } = useUserInfoLoaded();

  useEffect(() => {
    (async () => {
      if (
        userInfoLoaded &&
        isLoggedIn &&
        !recentlyGamesIsLoadedFromSuggester &&
        !isLoading &&
        (isShowRecentlyPlayedCategoryByDefault || showRecentlyPlayedCategory) &&
        isRecentDataRequired &&
        suggesterServiceEntityName
      ) {
        setIsLoading(true);
        const gamesLaunchIds = await GET_RECENTLY_PLAYED_LIST(
          suggesterServiceEntityName
        );
        if (IS_USE_PLEX_API) {
          if (!isEmpty(gamesLaunchIds)) {
            await fetchGamesPlex({
              filter: { launchId: gamesLaunchIds.slice(0, limit), limit },
              feedName,
              dontUseGamesStorage: true
            });
            setAreRecentlyGamesLoaded(true);
          } else {
            setAreRecentlyGamesLoaded(true);
          }
        } else {
          setAreRecentlyGamesLoaded(true);
        }
        // TODO: for some reason get called 2 times in lobby

        setIsLoading(false);
      }
    })();
  }, [
    isLoggedIn,
    recentlyGamesIsLoadedFromSuggester,
    suggesterServiceEntityName,
    showRecentlyPlayedCategory,
    fetchGamesPlex,
    feedName,
    limit,
    isRecentDataRequired,
    isShowRecentlyPlayedCategoryByDefault,
    userInfoLoaded
  ]);

  useEffect(() => {
    // reset recently played after leaving casino section to refetch each time user visits casino
    return () => {
      RESET_RECENTLY_PLAYED_LIST(suggesterServiceEntityName);
    };
  }, [suggesterServiceEntityName]);

  return { recentlyGamesIsLoadedFromSuggester, areRecentlyGamesLoaded };
};
