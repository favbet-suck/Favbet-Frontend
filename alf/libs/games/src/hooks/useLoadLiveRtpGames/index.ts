import { useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { IS_USE_PLEX_API } from '../../constants';
import {
  gamesStoreActions,
  useCategory,
  useGetIsLiveRtpGamesLoaded
} from '../../store';
import { useGetLoadFeedGamesCallback } from '../useGetLoadFeedGamesCallback';

const { GET_LIVE_RTP_GAMES } = gamesStoreActions;

export const useLoadLiveRtpGames = (feedName: string, limit?: number) => {
  const [isLoading, setIsLoading] = useState(false);
  const { casinoDynamicCategoriesIds = {} } = useOtherSettings();
  const isLiveRtpGamesLoaded = useGetIsLiveRtpGamesLoaded();
  const feedLiveRtpCategory = useCategory(
    casinoDynamicCategoriesIds.liveRtp,
    feedName
  );
  const fetchGamesPlex = useGetLoadFeedGamesCallback();
  const { userInfoLoaded } = useUserInfoLoaded();

  const showLiveRtpCategory = !isEmpty(feedLiveRtpCategory);

  useEffect(() => {
    (async () => {
      if (
        userInfoLoaded &&
        !isLiveRtpGamesLoaded &&
        showLiveRtpCategory &&
        !isLoading
      ) {
        setIsLoading(true);
        const data = await GET_LIVE_RTP_GAMES();
        const mixedGamesLaunchIds = data.mixed;

        if (IS_USE_PLEX_API && !isEmpty(mixedGamesLaunchIds)) {
          fetchGamesPlex({
            filter: { launchId: mixedGamesLaunchIds.slice(0, limit), limit },
            feedName,
            dontUseGamesStorage: true
          });
        }
        setIsLoading(false);
      }
    })();
  }, [isLiveRtpGamesLoaded, showLiveRtpCategory, feedName, userInfoLoaded]);
};
