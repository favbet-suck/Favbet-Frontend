import { memo } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useComponentConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import GamesSection from '../../../../../common/GamesSection';
import {
  IS_USE_PLEX_API,
  ROWS_WITH_GAMES,
  SEARCH_POPULAR_CATEGORY_GAMES_LIST_ID
} from '../../../../../constants';
import { useGetCasinoLobbyConfigs } from '../../../../../hooks';
import {
  useCategory,
  useExcludedActiveBonusGamesList
} from '../../../../../store';
import { CasinoTypeUnion, IGameWithPlaceholder } from '../../../../../types';
import RecommendedGamesOnCasinoSearch from '../../../RecommendedGamesOnCasinoSearch';
import { useBottomCategoryGamesList } from '../../../useBottomCategoryGamesList';

import styles from './index.module.css';

type Props = {
  casinoType: CasinoTypeUnion;
  feedName: string;
  casinoSearchBottomCategory: Record<
    string,
    string | { userCategory: string; guestCategory: string }
  >;
  isGamesResultEmpty?: boolean;
  recommendedCategory?: {
    categoryGames?: Array<IGameWithPlaceholder>;
  };
};

const BottomCategoryGamesList = ({
  casinoType,
  feedName,
  casinoSearchBottomCategory,
  isGamesResultEmpty = true,
  recommendedCategory
}: Props) => {
  const { t } = useI18n();
  const config = useComponentConfig();
  const { isDesktop } = useDeviceStore();
  const isLoggedIn = useIsLoggedIn();

  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();
  const { areGamesCardsMinimised } = useGetCasinoLobbyConfigs();

  let casinoSearchBottomCategoryName = casinoSearchBottomCategory[casinoType];
  const hasRecommendedGames = !!recommendedCategory?.categoryGames?.length;

  if (
    typeof casinoSearchBottomCategoryName === 'object' &&
    casinoSearchBottomCategoryName !== null
  ) {
    const { userCategory, guestCategory } = casinoSearchBottomCategoryName;
    casinoSearchBottomCategoryName = isLoggedIn ? userCategory : guestCategory;
  }

  const {
    page,
    handlePageChange,
    bottomCategoryGames,
    isAllGamesLoaded,
    isLoading
  } = useBottomCategoryGamesList({
    casinoSearchBottomCategoryName,
    feedName,
    casinoType
  });

  const bottomCategory = useCategory(casinoSearchBottomCategoryName, feedName);

  return (
    <>
      {hasRecommendedGames && isGamesResultEmpty && (
        <RecommendedGamesOnCasinoSearch
          gamesListKind={ROWS_WITH_GAMES.ALL}
          {...(isDesktop && {
            classNames: {
              recommendedHeaderDesktop: styles.recommendedHeaderDesktop,
              searchGameSectionTitle: styles.searchGameSectionTitle
            }
          })}
        />
      )}

      {!hasRecommendedGames &&
        isGamesResultEmpty &&
        !!bottomCategoryGames?.length && (
          <Box
            className={clsx([
              styles.bottomCategoryGames,
              areGamesCardsMinimised && styles.bottomCategoryGamesMinimised
            ])}
          >
            <GamesSection
              config={config}
              title={t(bottomCategory?.title || '')}
              games={bottomCategoryGames}
              classNames={{
                searchGamesList: styles.searchGamesList,
                searchGameSectionTitle: styles.searchGameSectionTitle,
                searchGameSectionTitleWrapper:
                  styles.searchGameSectionTitleWrapper
              }}
              isPaginationEnabled={IS_USE_PLEX_API || !isDesktop}
              categoryName={SEARCH_POPULAR_CATEGORY_GAMES_LIST_ID}
              excludedBonusGamesList={excludedBonusGamesList}
              {...(IS_USE_PLEX_API
                ? {
                    isPlexAllGamesLoaded: isAllGamesLoaded,
                    kind: ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION,
                    isPlexLoading: isLoading,
                    page,
                    handlePageChange
                  }
                : {
                    kind: ROWS_WITH_GAMES.ALL,
                    handlePageChange,
                    page
                  })}
            />
          </Box>
        )}
    </>
  );
};
export default memo(BottomCategoryGamesList);
