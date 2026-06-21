import { useEffect, useState } from 'react';
import { isEmpty } from 'ramda';
import { useI18n } from '@namespace/i18n';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { CamelizedIHallOfFameResponse } from '../../types';
import { getHallOfFame } from '../api';
import { useGetLoadFeedGamesCallback } from '../useGetLoadFeedGamesCallback';

export const useLoadHallOfFame = () => {
  const { f } = useI18n();
  const [hallOfFameData, setHallOfFameData] =
    useState<CamelizedIHallOfFameResponse>();
  const [isLoaded, setIsLoaded] = useState(false);
  const DATE_FORMATS_TYPES = f.getFormats();
  const fetchGamesPlex = useGetLoadFeedGamesCallback();
  const { userInfoLoaded } = useUserInfoLoaded();

  const loadHallOfFameData = async () => {
    const response = await getHallOfFame();

    if (response?.status !== 'success' || isEmpty(response.data?.months)) {
      return;
    }

    const normalizedData = {
      ...response.data,
      months: response.data.months.sort((a, b) => {
        const aMonthTs = f
          .getDateTime({
            date: a.month,
            format: DATE_FORMATS_TYPES.HALL_OF_FAME_DATE,
            withTZ: false
          })
          .toMillis();
        const bMonthTs = f
          .getDateTime({
            date: b.month,
            format: DATE_FORMATS_TYPES.HALL_OF_FAME_DATE,
            withTZ: false
          })
          .toMillis();

        return aMonthTs - bMonthTs;
      })
    };

    // TODO: such logic with removing duplicates should be inside useGetLoadFeedGamesCallback
    const gamesToFetch = Array.from(
      new Set(
        normalizedData.months.flatMap((month) =>
          month.wins.map((win) => win.internalGameId)
        )
      )
    );

    if (!isEmpty(gamesToFetch)) {
      await fetchGamesPlex({
        filter: {
          launchId: gamesToFetch,
          limit: gamesToFetch.length
        }
      });
    }

    setHallOfFameData(normalizedData);
    setIsLoaded(true);
  };

  useEffect(() => {
    if (userInfoLoaded) {
      loadHallOfFameData();
    }
  }, [userInfoLoaded]);

  return { hallOfFameData, isLoaded };
};
