import { useCallback } from 'react';
import { Camelized } from 'humps';
import { gte } from 'lodash-es';
import { useFiatExchange } from '@namespace/user';
import type { ISingleRealTimeWin } from '../../../../../hooks/api/realTimeWins';
import { PERFORMANCE_TEST_PROVIDERS } from '../../constants';

type MinAmountFilterConfig = {
  amount?: number;
};

type GamesMap = Record<string, { providerId?: string }>;
type LaunchIdToGameId = Record<string | number, string>;

export const useFilterRealTimeWins = (config: MinAmountFilterConfig = {}) => {
  const { convertToFiat } = useFiatExchange();
  const { amount } = config;

  return useCallback(
    (
      items: Camelized<ISingleRealTimeWin>[] = [],
      fetchedGamesList: GamesMap = {},
      fetchedLaunchIdToGameId: LaunchIdToGameId = {}
    ) => {
      return items.filter((win) => {
        const providerId =
          fetchedGamesList[fetchedLaunchIdToGameId[win.internalGameId]]
            ?.providerId;

        const isPerformanceTestProvider =
          providerId != null && PERFORMANCE_TEST_PROVIDERS.includes(providerId);

        if (isPerformanceTestProvider || !providerId) {
          return false;
        }

        if (!amount) {
          return true;
        }

        const fiatAmount = convertToFiat(win.amount, win.currency);
        return gte(fiatAmount, amount);
      });
    },
    [amount, convertToFiat]
  );
};
