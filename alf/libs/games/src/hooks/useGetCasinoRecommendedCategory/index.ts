import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { RECOMMENDED_CATEGORY } from '../../constants';
import { useGetRecommendedGamesIds } from '../../store';
import { CasinoTypeUnion } from '../../types';
import { Category } from '../../types/category';
import { useCasinoSettings } from '../useCasinoSettings';

type UseGetCasinoRecommendedCategoryParams = {
  showRecommendedCategory: boolean;
  lobbyPageUrl: string;
  logo?: string;
  logoActive?: string;
  casinoType: CasinoTypeUnion;
  feedName: string;
};

export const useGetCasinoRecommendedCategory = ({
  showRecommendedCategory,
  lobbyPageUrl,
  logo,
  logoActive,
  casinoType,
  feedName
}: UseGetCasinoRecommendedCategoryParams): Category[] => {
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();
  const { login } = useGeneralRoutes();
  const title: string = t(RECOMMENDED_CATEGORY.title);
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const recommendedGamesIds = useGetRecommendedGamesIds(
    suggesterServiceEntityName,
    feedName
  );
  const isNoRecommendedGames = isEmpty(recommendedGamesIds);

  return useMemo(() => {
    if (isNoRecommendedGames) {
      return [];
    }

    if (showRecommendedCategory) {
      return isLoggedIn
        ? [
            {
              id: RECOMMENDED_CATEGORY.id,
              title,
              logo,
              logoActive
            }
          ]
        : [
            {
              id: RECOMMENDED_CATEGORY.id,
              title,
              link: `${login}?${REDIRECT_PARAM}${lobbyPageUrl}/${RECOMMENDED_CATEGORY.id}`,
              logo,
              logoActive
            }
          ];
    }
    return [];
  }, [
    showRecommendedCategory,
    isLoggedIn,
    title,
    logo,
    logoActive,
    login,
    lobbyPageUrl,
    isNoRecommendedGames
  ]);
};
