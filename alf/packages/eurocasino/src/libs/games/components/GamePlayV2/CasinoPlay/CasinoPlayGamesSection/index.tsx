import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import {
  useCasinoSettings,
  useCategory,
  useExcludedActiveBonusGamesList,
  useGamesData,
  useGetFeedCategoryGames,
  useGetFeedName,
  useGetRecommendedGamesIds,
  useLoadCasinoFeed,
  useLoadCategory,
  useLoadRecommendedGames
} from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { useGetCasinoShowGameCategory } from '../../../../hooks';
import { GamesSection } from '../../../GamesSection';
import { GamePlayConfig } from '../../types';

type CasinoPlayGamesSectionProps = {
  casinoType: CasinoTypeUnion;
  config: GamePlayConfig;
};

export const CasinoPlayGamesSection = ({
  casinoType,
  config
}: CasinoPlayGamesSectionProps) => {
  const { t } = useI18n();
  const feedName = useGetFeedName(casinoType);
  const showGameCategoryId = useGetCasinoShowGameCategory(casinoType);

  useLoadCasinoFeed({
    feedNames: feedName,
    limit: 20
  });

  useLoadRecommendedGames({
    casinoType,
    feedName,
    limit: 20,
    shouldLoadRecommendedCategory: true
  });

  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const gamesData = useGamesData();

  const recommendedGamesIds: string[] = useGetRecommendedGamesIds(
    suggesterServiceEntityName,
    feedName
  );

  const recommendedGames = useMemo(
    () => recommendedGamesIds.map((gameId) => gamesData[gameId]),
    [gamesData, recommendedGamesIds]
  );

  const category = useCategory(showGameCategoryId, feedName);
  const categoryGames = useGetFeedCategoryGames(showGameCategoryId, feedName);

  useLoadCategory({
    feedNames: feedName,
    categoryId: showGameCategoryId
  });

  const categoryLogo = recommendedGames.length
    ? '/minio/games/categories-icons/recommended.png'
    : category?.logo;
  const games = recommendedGames.length ? recommendedGames : categoryGames;
  const title = recommendedGames.length
    ? t('content.games.category.recommended')
    : category?.title;

  if (isEmpty(games)) {
    return null;
  }

  return (
    <Box padding="l 0 l 0">
      <GamesSection
        // game section config type is config from Casino Games config
        // which is different from Casino Play config.
        config={config}
        title={title}
        games={games}
        logo={categoryLogo}
        isPlayGamesSectionView={true}
        excludedBonusGamesList={excludedBonusGamesList}
        kind={1}
      />
    </Box>
  );
};
