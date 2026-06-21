import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  useCategories,
  usePrepareCategoryJackpotsTotalData,
  useWidgetGamesCategory
} from '../../store/selectors';
import { getFirstNPictureGames } from '../../utils';

export const usePrepareJackpotsCategories = ({
  gamesAmountInJackpotCard = 3,
  allowedJackpotIdentifiers
}: {
  gamesAmountInJackpotCard?: number | undefined;
  allowedJackpotIdentifiers: string[];
}) => {
  const { jackpotsWidgetConfig } = useOtherSettings();
  const { jackpotsWidgetFeedName = '' } = jackpotsWidgetConfig ?? {};

  const categories = useCategories(jackpotsWidgetFeedName);
  const preparedCategories = useWidgetGamesCategory(categories);

  const preparedCategoriesWithCorrectGamesAmount = useMemo(
    () =>
      getFirstNPictureGames(
        preparedCategories,
        categories,
        gamesAmountInJackpotCard
      ),
    [categories, preparedCategories, gamesAmountInJackpotCard]
  );

  const jackpotCategoriesWithJackpotData = usePrepareCategoryJackpotsTotalData(
    preparedCategoriesWithCorrectGamesAmount
  );

  return useMemo(
    () =>
      jackpotCategoriesWithJackpotData.filter((jackpotCategory) =>
        allowedJackpotIdentifiers.includes(jackpotCategory.jackpotIdentifier)
      ),
    [jackpotCategoriesWithJackpotData, allowedJackpotIdentifiers]
  );
};
