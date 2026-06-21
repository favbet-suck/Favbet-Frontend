import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Box, Search } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  FILTER_TYPES,
  MIN_GAMES_SEARCH_QUERY_LENGTH
} from '../../../../../../constants';
import {
  useCasinoSearchLogAction,
  useGetSearchHistory,
  useLocalSearchFilters,
  useSearchFilter,
  useSearchGames
} from '../../../../../../hooks';
import { useIsFeedDataLoaded } from '../../../../../../store';
import { FilterStateType, OnGameClick } from '../../../../../../types';
import { SearchHistory } from '../../../../SearchHistory';
import { SearchResultGames } from '../../../../SearchResultGames';
import { useGameListCommonProps } from '../../../../useGameListCommonProps';
import { useRecommendedGamesCasinoSearch } from '../../../../useRecommendedGamesCasinoSearch';
import { getGamesListId } from '../../../../utils/getGamesListId';
import BaseSearchModal from '../../../Shared/BaseSearchModal';
import BottomCategoryGamesList from '../../../Shared/BottomCategoryGamesList';
import CategoriesDropDown from '../../DropDowns/CategoriesDropDown';
import ProvidersDropDown from '../../DropDowns/ProvidersDropDown';
import SearchInfo from '../../SearchInfo';

import styles from './index.module.css';

const GamesSearchModal = ({
  feedName,
  onClose,
  casinoSearchBottomCategory
}: {
  feedName: string;
  onClose: () => void;
  casinoSearchBottomCategory: Record<string, unknown>;
}) => {
  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();
  const resultsBlock = useRef<HTMLDivElement | null>(null);
  const gameListCommonProps = useGameListCommonProps();
  const { casinoType } = gameListCommonProps;

  const recommendedCategory = useRecommendedGamesCasinoSearch();

  const [query, setQuery] = useState('');

  const filterData = useSearchFilter(() => {});

  const { resetAllFilters, filterState, applyFilter, resetFilter } = filterData;
  const isLobbyFeedLoaded = useIsFeedDataLoaded(feedName);

  const {
    gamesResult,
    debouncedQuery,
    isLoading: isPlexLoading,
    loadGames,
    isAllGamesLoaded,
    totalGames,
    areGamesFiltered
  } = useSearchGames({
    feedName,
    query,
    filterState
  });

  const {
    searchesList,
    onGameClick,
    searchListTitle,
    selectedSearch,
    resetSelectedSearchItem,
    onSearchItemClick
  } = useGetSearchHistory(casinoType, query);

  const gamesListId = getGamesListId(
    debouncedQuery,
    filterState,
    recommendedCategory
  );

  const isFilterFilled = !!(
    filterState.categories.length || filterState.providers.length
  );

  const { handleLaunchGameClick } = useCasinoSearchLogAction(
    query,
    casinoType,
    gamesResult?.length || 0,
    filterState
  );

  const onGameClickInhanced: OnGameClick = (payload) => {
    onGameClick();
    handleLaunchGameClick(payload);
  };

  const isSearchQueryFilled =
    debouncedQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH;

  const onSearchQueryChange = useCallback(
    (newValue: string) => {
      setQuery(newValue);
      resetSelectedSearchItem();
    },
    [setQuery, resetSelectedSearchItem]
  );

  const selectedProviders = useMemo(
    () => filterState?.providers,
    [filterState?.providers]
  );

  const selectedCategories = useMemo(
    () => filterState?.categories,
    [filterState?.categories]
  );

  const {
    categoriesFilter,
    providersFilter,
    onFilterItemClick,
    onReset,
    wasFilterChanged
  } = useLocalSearchFilters(selectedCategories, selectedProviders);

  const useFilterCallbacks = (filterType: keyof FilterStateType) => {
    const onApplyClick = useCallback(
      (selectedItems: string[]) => {
        applyFilter(filterType, selectedItems);
        scrollTo({ el: resultsBlock.current });
      },
      [filterType]
    );

    const onResetClick = useCallback(() => {
      resetFilter(filterType);
      scrollTo({ el: resultsBlock.current });
    }, [filterType]);

    return { onApplyClick, onResetClick };
  };

  const {
    onApplyClick: onApplyClickProviders,
    onResetClick: onResetClickProviders
  } = useFilterCallbacks(FILTER_TYPES.PROVIDERS);
  const {
    onApplyClick: onApplyClickCategories,
    onResetClick: onResetClickCategories
  } = useFilterCallbacks(FILTER_TYPES.CATEGORIES);

  const resetAllFiltersMemoized = useCallback(() => {
    resetAllFilters();
    scrollTo({ el: resultsBlock.current });
  }, [resetAllFilters]);

  const { gamesFilterConfig = {} } = useOtherSettings() || {};
  const {
    isCasinoSearchWithCategoriesFilter = false,
    isCasinoSearchWithProvidersFilter = false
  } = gamesFilterConfig?.[casinoType] ?? {};

  const isCasinoSearchWithFilter =
    isCasinoSearchWithCategoriesFilter || isCasinoSearchWithProvidersFilter;

  useEffect(() => {
    if (debouncedQuery?.length >= MIN_GAMES_SEARCH_QUERY_LENGTH) {
      logAmplitude({
        actionName: LOG_ACTIONS.SEARCH_INPUT,
        isMatchPath: true
      });
    }
  }, [debouncedQuery]);
  const isSearchResultGamesVisible =
    isPlexLoading ||
    ((isFilterFilled || isSearchQueryFilled) && areGamesFiltered);

  return (
    <BaseSearchModal
      onClose={onClose}
      title={t('web.games.search.placeholder')}
      classNamesConfig={{
        modalWrapperClassName: styles.gamesSearchModalWrapper
      }}
    >
      <Box
        className={styles.gamesSearchWrapper}
        direction="column"
        justify="start"
        data-role="games-search-wrapper"
      >
        <Box
          align="center"
          direction="row"
          className={styles.searchFiltersBlock}
          data-role="search-filters-block"
        >
          <Search
            data-role="c-search-modal-search-input"
            setQuery={onSearchQueryChange}
            query={query}
            minQueryLength={MIN_GAMES_SEARCH_QUERY_LENGTH}
            usePopover={false}
            haveToCloseOutsideClick={false}
            placeholder={t('casinoGames.searchplaceholder')}
            classNames={{
              wrapperClass: styles.searchWrapper
            }}
          />
          {isCasinoSearchWithFilter && (
            <Box className={styles.filtersBlock} data-role="filters-section">
              <Box
                className={styles.filtersBlockWrapper}
                data-role="filters-block-wrapper"
              >
                {isCasinoSearchWithProvidersFilter && (
                  <ProvidersDropDown
                    feedName={feedName}
                    onApplyClick={onApplyClickProviders}
                    onResetClick={onResetClickProviders}
                    filter={providersFilter}
                    onFilterItemClick={onFilterItemClick}
                    onReset={onReset}
                    wasFilterChanged={wasFilterChanged}
                  />
                )}
                {isCasinoSearchWithCategoriesFilter && (
                  <CategoriesDropDown
                    feedName={feedName}
                    onApplyClick={onApplyClickCategories}
                    onResetClick={onResetClickCategories}
                    filter={categoriesFilter}
                    onFilterItemClick={onFilterItemClick}
                    onReset={onReset}
                    wasFilterChanged={wasFilterChanged}
                  />
                )}
              </Box>
            </Box>
          )}
        </Box>
        {searchesList.length ? (
          <SearchHistory
            searchesList={searchesList}
            onSearchItemClick={(searchQuery: string) => {
              setQuery(searchQuery);
              onSearchItemClick(searchQuery);
            }}
            searchListTitle={searchListTitle}
            selectedSearch={selectedSearch}
          />
        ) : null}
        {isFilterFilled || isSearchQueryFilled ? (
          <SearchInfo
            feedName={feedName}
            gamesAmount={totalGames ?? 0}
            selectedCategories={selectedCategories}
            selectedProviders={selectedProviders}
            onApplyClickProviders={onApplyClickProviders}
            onApplyClickCategories={onApplyClickCategories}
            resetAllFilters={resetAllFiltersMemoized}
            providersFilter={providersFilter}
            categoriesFilter={categoriesFilter}
          />
        ) : null}
        <Box
          ref={resultsBlock}
          direction="column"
          className={styles.scrollableBlock}
        >
          {isSearchResultGamesVisible && (
            <SearchResultGames
              isFeedLoaded={Boolean(isLobbyFeedLoaded)}
              games={gamesResult}
              gamesListId={gamesListId}
              onGameClick={onGameClickInhanced}
              onChangePage={loadGames}
              casinoType={casinoType}
              classNames={{
                searchGamesList: styles.searchGamesList
              }}
              isPlexAllGamesLoaded={isAllGamesLoaded}
              isPlexLoading={isPlexLoading}
              areGamesFiltered={areGamesFiltered}
            />
          )}
          {!gamesResult?.length && (
            <BottomCategoryGamesList
              casinoSearchBottomCategory={
                casinoSearchBottomCategory as Record<
                  string,
                  string | { userCategory: string; guestCategory: string }
                >
              }
              feedName={feedName}
              casinoType={casinoType}
              isGamesResultEmpty={!gamesResult?.length}
              recommendedCategory={recommendedCategory ?? undefined}
            />
          )}
        </Box>
      </Box>
    </BaseSearchModal>
  );
};
export default GamesSearchModal;
