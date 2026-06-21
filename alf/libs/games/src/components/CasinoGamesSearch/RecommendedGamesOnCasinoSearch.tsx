import { memo } from 'react';
import clsx from 'clsx';
import GamesList from '../../common/GamesList';
import GamesSectionHeader from '../../common/GamesSectionHeader';
import {
  ROWS_WITH_GAMES,
  SEARCH_RECOMMENDED_CATEGORY_GAMES_LIST_ID
} from '../../constants';
import { useGetCasinoLobbyConfigs } from '../../hooks';
import { useExcludedActiveBonusGamesList } from '../../store';
import { gamesPlaceholder } from '../../utils';
import { useGameListCommonProps } from './useGameListCommonProps';
import { useRecommendedGamesCasinoSearch } from './useRecommendedGamesCasinoSearch';

import styles from './index.module.css';

const RecommendedGamesOnCasinoSearch = ({
  gamesListKind = ROWS_WITH_GAMES.ALL_WITHOUT_PAGINATION,
  classNames = {}
}: {
  gamesListKind?: string;
  classNames?: Record<string, string>;
}) => {
  const { recommendedHeaderDesktop = '', searchGameSectionTitle = '' } =
    classNames;
  const { areGamesCardsMinimised } = useGetCasinoLobbyConfigs();

  const gameListCommonProps = useGameListCommonProps();
  const recommendedCategory = useRecommendedGamesCasinoSearch();

  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

  return recommendedCategory ? (
    <div
      className={clsx([
        styles.resultsWrapper,
        areGamesCardsMinimised && styles.resultsWrapperMinimised
      ])}
    >
      <GamesSectionHeader
        title={recommendedCategory.title}
        className={clsx([styles.recommendedHeader, recommendedHeaderDesktop])}
        classNames={{
          searchGameSectionTitle
        }}
      />
      <GamesList
        games={
          recommendedCategory.isCategoryLoading
            ? gamesPlaceholder
            : recommendedCategory.categoryGames
        }
        excludedBonusGamesList={excludedBonusGamesList}
        kind={gamesListKind}
        id={SEARCH_RECOMMENDED_CATEGORY_GAMES_LIST_ID}
        classNames={{ searchGamesList: styles.searchGamesList }}
        {...gameListCommonProps}
      />
    </div>
  ) : null;
};

export default memo(RecommendedGamesOnCasinoSearch);
