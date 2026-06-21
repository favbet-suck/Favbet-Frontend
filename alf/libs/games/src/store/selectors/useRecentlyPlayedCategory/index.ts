import { useMemo } from 'react';
import { isEmpty, isUndefined } from 'lodash-es';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import {
  LOBBY_RECENTLY_PLAYED_GAMES_AMOUNT,
  RECENTLY_PLAYED_CATEGORY,
  SECTION_TYPES
} from '../../../constants';
import { useGetRecentlyPlayedData } from '../useGetRecentlyPlayedData';

interface ICategoryLogos {
  recentlyPlayedActive?: string;
  recentlyPlayed?: string;
}

interface IUseRecentlyPlayedCategoryInput {
  feedName: string;
  suggesterServiceEntityName: string;
  showRecentlyPlayedCategory?: boolean;
  maxGamesAmount?: number;
  isViewAllEnabled?: boolean;
  categoryLogos?: ICategoryLogos;
  logo?: string;
  logoActive?: string;
  isEmptyShown?: boolean;
}

export const useRecentlyPlayedCategory = ({
  feedName,
  suggesterServiceEntityName,
  showRecentlyPlayedCategory,
  maxGamesAmount = LOBBY_RECENTLY_PLAYED_GAMES_AMOUNT,
  isViewAllEnabled = false,
  categoryLogos = {},
  logo,
  logoActive,
  isEmptyShown
}: IUseRecentlyPlayedCategoryInput) => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const { recentlyPlayedGames, isRecentlyPlayedLoaded } =
    useGetRecentlyPlayedData({ suggesterServiceEntityName, feedName });

  const preparedRecentlyPlayedCategory = useMemo(
    () => ({
      id: RECENTLY_PLAYED_CATEGORY.id,
      type: SECTION_TYPES.CATEGORY_RECENTLY_PLAYED,
      title: t(RECENTLY_PLAYED_CATEGORY.title),
      categoryGames: recentlyPlayedGames,
      isCategoryLoading: !isRecentlyPlayedLoaded,
      maxGamesAmount,
      isViewAllEnabled,
      logoActive: categoryLogos?.recentlyPlayedActive || logoActive,
      logo: categoryLogos?.recentlyPlayed || logo
    }),
    [
      t,
      recentlyPlayedGames,
      isRecentlyPlayedLoaded,
      maxGamesAmount,
      isViewAllEnabled,
      categoryLogos?.recentlyPlayedActive,
      categoryLogos?.recentlyPlayed,
      logoActive,
      logo
    ]
  );

  const isShow = !isUndefined(isEmptyShown)
    ? !isEmptyShown
    : isEmpty(recentlyPlayedGames);

  if (!showRecentlyPlayedCategory || !isLoggedIn || isShow) {
    return null;
  }

  return preparedRecentlyPlayedCategory;
};
