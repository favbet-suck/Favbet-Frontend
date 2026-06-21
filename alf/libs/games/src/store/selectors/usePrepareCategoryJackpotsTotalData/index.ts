import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { IGamesCategoryWidget } from '../../../types';
import { useGamesStore } from '../../store';

export const usePrepareCategoryJackpotsTotalData = (
  preparedJackpotsCategories: IGamesCategoryWidget[]
) => {
  const { jackpotsWidgetConfig } = useOtherSettings();
  const { jackpotFeedCategoryNameToJackpotIdentifier } =
    jackpotsWidgetConfig ?? {};

  const providersJackpotsData = useGamesStore(
    (store) => store.providersJackpotsData
  );

  return useMemo(
    () =>
      preparedJackpotsCategories
        .map((jackpotCategory) => {
          const jackpotIdentifier =
            jackpotFeedCategoryNameToJackpotIdentifier[jackpotCategory.id];
          return {
            ...jackpotCategory,
            jackpotIdentifier,
            jackpotTotalData: providersJackpotsData[jackpotIdentifier]?.total
          };
        })
        .filter((item) => item.jackpotTotalData),
    [
      preparedJackpotsCategories,
      providersJackpotsData,
      jackpotFeedCategoryNameToJackpotIdentifier
    ]
  );
};
