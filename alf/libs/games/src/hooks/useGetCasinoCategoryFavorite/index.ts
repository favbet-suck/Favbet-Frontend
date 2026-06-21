import { useMemo } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { FAVORITE_CATEGORY } from '../../constants';
import { Category } from '../../types/category';

type UseGetCasinoCategoryFavoriteParams = {
  showFavoritesCategory: boolean;
  lobbyPageUrl: string;
  logo?: string;
  logoActive?: string;
};

export const useGetCasinoCategoryFavorite = ({
  showFavoritesCategory,
  lobbyPageUrl,
  logo,
  logoActive
}: UseGetCasinoCategoryFavoriteParams): Category[] => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const { login } = useGeneralRoutes();
  const title = t(FAVORITE_CATEGORY.title);

  return useMemo(() => {
    if (showFavoritesCategory) {
      return isLoggedIn
        ? [
            {
              id: FAVORITE_CATEGORY.id,
              title,
              logo,
              logoActive
            }
          ]
        : [
            {
              id: FAVORITE_CATEGORY.id,
              title,
              link: `${login}?${REDIRECT_PARAM}${lobbyPageUrl}/${FAVORITE_CATEGORY.id}`,
              logo,
              logoActive
            }
          ];
    }
    return [];
  }, [
    showFavoritesCategory,
    isLoggedIn,
    title,
    logo,
    logoActive,
    login,
    lobbyPageUrl
  ]);
};
