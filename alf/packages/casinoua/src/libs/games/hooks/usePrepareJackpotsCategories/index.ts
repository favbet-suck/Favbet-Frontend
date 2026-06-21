import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useCategories } from '@namespace/games';
import {
  useGamesStore,
  useWidgetGamesCategory
} from '@namespace/games/src/store';

export const usePrepareJackpotsCategories = () => {
  const { jackpotsWidgetConfig } = useOtherSettings();
  const {
    jackpotsWidgetFeedName = '',
    jackpotFeedCategoryNameToJackpotIdentifier
  } = jackpotsWidgetConfig ?? {};

  const categories = useCategories(jackpotsWidgetFeedName);
  const preparedCategories = useWidgetGamesCategory(categories);

  const providersJackpotsData = useGamesStore(
    (store) => store.providersJackpotsData
  );

  return useMemo(
    () =>
      preparedCategories
        .map((jackpotCategory) => {
          const jackpotIdentifier =
            jackpotFeedCategoryNameToJackpotIdentifier[jackpotCategory.id];

          return {
            ...jackpotCategory,
            jackpotIdentifier
          };
        })
        .filter((category) => {
          const jackpotData =
            providersJackpotsData?.[category.jackpotIdentifier];

          return jackpotData && Number(jackpotData?.total?.currentWin);
        }),
    [
      preparedCategories,
      providersJackpotsData,
      jackpotFeedCategoryNameToJackpotIdentifier
    ]
  );
};
