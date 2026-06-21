import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import {
  LOBBY_RECOMMENDED_GAMES_AMOUNT,
  RECOMMENDED_CATEGORY,
  SECTION_TYPES
} from '../../../constants';
import { useGamesData } from '../useGamesData';
import { useGetIsRecommendedGamesLoaded } from '../useGetIsRecommendedGamesLoaded';
import { useGetRecommendedGamesIds } from '../useGetRecommendedGamesIds';

interface ICategoryLogos {
  recommendedActive?: string;
  recommended?: string;
}

interface IUseRecommendedGamesCategoryInput {
  feedName: string;
  suggesterServiceEntityName: string;
  showRecommendedCategory?: boolean;
  maxGamesAmount?: number;
  isViewAllEnabled?: boolean;
  categoryLogos?: ICategoryLogos;
}

export const useRecommendedGamesCategory = ({
  feedName,
  suggesterServiceEntityName,
  showRecommendedCategory,
  maxGamesAmount = LOBBY_RECOMMENDED_GAMES_AMOUNT,
  isViewAllEnabled = true,
  categoryLogos = {}
}: IUseRecommendedGamesCategoryInput) => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const gamesData = useGamesData();

  const isRecommendedGamesLoaded = useGetIsRecommendedGamesLoaded(
    suggesterServiceEntityName
  );

  const recommendedGamesIds = useGetRecommendedGamesIds(
    suggesterServiceEntityName,
    feedName
  );

  const actualRecommendedGames = useMemo(
    () => recommendedGamesIds.map((gameId) => gamesData[gameId]),
    [gamesData, recommendedGamesIds]
  );

  const preparedCategory = useMemo(
    () => ({
      id: RECOMMENDED_CATEGORY.id,
      type: SECTION_TYPES.CATEGORY_RECOMMENDED,
      title: t(RECOMMENDED_CATEGORY.title),
      categoryGames: actualRecommendedGames,
      isCategoryLoading: !isRecommendedGamesLoaded,
      isViewAllEnabled,
      maxGamesAmount,
      logoActive: categoryLogos?.recommendedActive,
      logo: categoryLogos?.recommended
    }),
    [
      t,
      actualRecommendedGames,
      isRecommendedGamesLoaded,
      isViewAllEnabled,
      maxGamesAmount,
      categoryLogos?.recommendedActive,
      categoryLogos?.recommended
    ]
  );

  if (
    !showRecommendedCategory ||
    !isLoggedIn ||
    (isRecommendedGamesLoaded && isEmpty(actualRecommendedGames))
  ) {
    return null;
  }

  return preparedCategory;
};
