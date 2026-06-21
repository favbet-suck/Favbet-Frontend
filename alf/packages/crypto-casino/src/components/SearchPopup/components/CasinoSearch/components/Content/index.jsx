import { useEffect, useMemo, useRef } from 'react';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  MIN_GAMES_SEARCH_QUERY_LENGTH,
  useCategory,
  useGetFeedCategoryGames,
  useGetFeedName,
  useSearchGames
} from '@namespace/games';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { GamesSection } from '../../../../../../libs/games/components/GamesSection';
import { GAMES_LIST_PAGE_SIZE } from '../../../../../../libs/games/constants';
import { SearchGamesResultContent } from './components/SearchGamesResultContent';

import styles from './index.module.css';

export const Content = ({
  config,
  onGameClick,
  searchQuery,
  providers,
  categories,
  setProviders,
  setCategories,
  isSearchModal,
  scrollContainerRef
}) => {
  const { t } = useI18n();
  const otherSettings = useOtherSettings();
  const { casinoType } = config;
  const { casinoSearchBottomCategory = {} } = otherSettings;
  const casinoSearchBottomCategoryName = casinoSearchBottomCategory[casinoType];
  const feedName = useGetFeedName(casinoType);
  const bottomCategory = useCategory(casinoSearchBottomCategoryName, feedName);

  const bottomCategoryGames = useGetFeedCategoryGames(
    casinoSearchBottomCategoryName,
    feedName
  );
  const { isDesktop } = useDeviceStore();

  const filterState = useMemo(
    () => ({
      categories,
      providers
    }),
    [categories, providers]
  );

  const {
    gamesResult,
    debouncedQuery,
    loadGames,
    isLoading,
    totalGames,
    areGamesFiltered
  } = useSearchGames({
    feedName,
    query: searchQuery,
    pageSize: GAMES_LIST_PAGE_SIZE,
    filterState
  });

  const isFilterFilled = !!(categories.length || providers.length);
  const prevIsLoading = useRef(isLoading);

  useEffect(() => {
    if (prevIsLoading.current && !isLoading) {
      if (isFilterFilled) {
        logAction(LOG_ACTIONS.CASINO_GAME_SEARCH_FILTER_APPLIED, {
          providers,
          categories,
          results_count: totalGames || 0,
          value: debouncedQuery,
          search_query: debouncedQuery
        });
      }
    }
    prevIsLoading.current = isLoading;
  }, [
    isLoading,
    categories,
    providers,
    totalGames,
    debouncedQuery,
    isFilterFilled
  ]);

  useEffect(() => {
    scrollTo({ el: scrollContainerRef?.current, behavior: 'instant' });
  }, [debouncedQuery, filterState]);

  const isSearchQueryFilled =
    debouncedQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH;

  const isBottomCategoryShown =
    casinoSearchBottomCategoryName && !!bottomCategoryGames?.length;

  const isSearchResultContentVisible =
    isLoading || ((isFilterFilled || isSearchQueryFilled) && areGamesFiltered);

  return (
    <Box flex="1" direction="column" className={styles.general}>
      <Box direction="column" className={styles.gamesWrapper}>
        {isSearchResultContentVisible && (
          <SearchGamesResultContent
            gamesResult={gamesResult}
            loadGames={loadGames}
            isLoading={isLoading}
            config={config}
            debouncedQuery={debouncedQuery}
            onGameClick={onGameClick}
            totalGames={totalGames}
            providers={providers}
            categories={categories}
            setProviders={setProviders}
            setCategories={setCategories}
            isSearchModal={isSearchModal}
          />
        )}
        {isBottomCategoryShown && (
          <GamesSection
            onGameClick={onGameClick}
            config={config}
            title={t(bottomCategory?.title)}
            games={bottomCategoryGames}
            viewAll={null}
            kind={isDesktop ? 2 : 4}
            isHideLastGamesColumn={isDesktop}
            horizontalScrollDisabled={true}
            classNames={{
              sectionClassName: styles.sectionClassName,
              gamesListClassName: styles.gamesListClassName,
              headerTitleWrapperClassName: styles.headerTitleWrapperClassName,
              gamesListRow: styles.gamesListRow
            }}
          />
        )}
      </Box>
    </Box>
  );
};
