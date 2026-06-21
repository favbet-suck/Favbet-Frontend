import { startTransition, useCallback } from 'react';
import { isEmpty, uniqueId } from 'lodash-es';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { IS_USE_PLEX_API } from '../../../../constants';
import { realTimeWins, useGetLoadFeedGamesCallback } from '../../../../hooks';
import { CASINO_TYPE_FOR_REQUEST, LIMIT } from '../constants';
import { RealTimeWinItem } from '../types';

export const useGetLoadRealTimeWins = ({
  casinoType,
  sliderItemsLength
}: {
  casinoType: keyof typeof CASINO_TYPE_FOR_REQUEST;
  sliderItemsLength: number;
}) => {
  const fetchGamesPlex = useGetLoadFeedGamesCallback();
  const { userInfoLoaded } = useUserInfoLoaded();

  return useCallback(
    async (onFetchWinsSuccess: (wins: RealTimeWinItem[]) => void) => {
      if (!userInfoLoaded) {
        return;
      }
      const {
        data: { items: fetchedWins = [] }
      } = await realTimeWins({
        limit: LIMIT,
        gameList: CASINO_TYPE_FOR_REQUEST[casinoType]
      });

      if (IS_USE_PLEX_API && !isEmpty(fetchedWins)) {
        await fetchGamesPlex({
          filter: {
            launchId: fetchedWins
              .map(({ internalGameId }) => internalGameId)
              .slice(0, LIMIT),
            limit: LIMIT
          }
        });
      }

      startTransition(() => {
        const preparedWins = fetchedWins
          .slice(0, sliderItemsLength)
          .map((item) => ({
            ...item,
            key: uniqueId('item_'),
            amount: Number(item.amount)
          }));
        onFetchWinsSuccess(preparedWins);
      });
    },
    [casinoType, fetchGamesPlex, sliderItemsLength, userInfoLoaded]
  );
};
