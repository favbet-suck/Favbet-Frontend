import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AText, Box, Input } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  FILTER_TYPES,
  MIN_GAMES_SEARCH_QUERY_LENGTH,
  useCasinoSearchLogAction,
  useCategory,
  useExcludedActiveBonusGamesList,
  useGetFeedCategoryGames,
  useGetFeedName,
  useIsFeedDataLoaded,
  useLocalSearchFilters,
  useSearchFilter,
  useSearchGames
} from '@namespace/games';
import {
  CasinoTypeUnion,
  FilterKeysUnion,
  IGamesConfig
} from '@namespace/games/src/types';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { GAMES_LIST_PAGE_SIZE } from '../../../constants';
import { GamesSection } from '../../GamesSection';
import { MobileGamesFiltersSection } from '../Mobile';
import CategoriesDropDown from './DropDowns/CategoriesDropDown';
import ProvidersDropDown from './DropDowns/ProvidersDropDown';
import SearchInfo from './SearchInfo/index.jsx';
import { SearchGamesResultContent } from './SearchGamesResultContent';

import styles from './index.module.css';

type ContentProps = {
  casinoType: CasinoTypeUnion;
  config: IGamesConfig;
  onHandleGoBackClickChange: (handleGoBackClick: (() => void) | null) => void;
  onDrawerStateChange?: (isOpen: boolean) => void;
};

export const Content = ({
  casinoType,
  config,
  onHandleGoBackClickChange,
  onDrawerStateChange
}: ContentProps) => {
  const { t } = useI18n();
  const otherSettings = useOtherSettings();
  const { casinoSearchBottomCategory = {} } = otherSettings;
  const casinoSearchBottomCategoryName = casinoSearchBottomCategory[casinoType];
  const [searchQuery, setSearchQuery] = useState('');
  const feedName = useGetFeedName(casinoType);
  const bottomCategory = useCategory(casinoSearchBottomCategoryName, feedName);
  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();
  const isFeedLoaded = useIsFeedDataLoaded(feedName);
  const resultsBlock = useRef(null);
  const bottomCategoryGames = useGetFeedCategoryGames(
    casinoSearchBottomCategoryName,
    feedName
  );
  const { isDesktop } = useDeviceStore();

  const filterData = useSearchFilter();
  const { resetAllFilters, filterState, applyFilter, resetFilter } = filterData;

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

  const useFilterCallbacks = (filterType: FilterKeysUnion) => {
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

  const { gamesFilterConfig = {} } = otherSettings;
  const {
    isCasinoSearchWithCategoriesFilter = false,
    isCasinoSearchWithProvidersFilter = false
  } = gamesFilterConfig[casinoType] ?? {};

  const isCasinoSearchWithFilter =
    isCasinoSearchWithCategoriesFilter || isCasinoSearchWithProvidersFilter;

  const onSearch: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    setSearchQuery(e.target.value);
  };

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

  const { handleLaunchGameClick, handleGoBackClick } = useCasinoSearchLogAction(
    searchQuery,
    casinoType,
    gamesResult?.length || 0,
    filterState
  );

  useEffect(() => {
    onHandleGoBackClickChange(handleGoBackClick);
  }, [handleGoBackClick, onHandleGoBackClickChange]);

  const isFilterFilled = !!(
    filterState.categories.length || filterState.providers.length
  );
  const isSearchQueryFilled =
    debouncedQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH;

  const isBottomCategoryShown =
    casinoSearchBottomCategoryName &&
    !!bottomCategoryGames?.length &&
    !gamesResult?.length;

  const isSearchResultContentVisible =
    isLoading || ((isFilterFilled || isSearchQueryFilled) && areGamesFiltered);

  return (
    <Box
      flex="1"
      direction="column"
      padding="0 m ms m"
      className={styles.general}
    >
      <Box direction="column" className={styles.headerWrapper}>
        <Box>
          <Input
            size="s"
            type="text"
            value={searchQuery}
            onChange={onSearch}
            clearable={true}
            autoFocus={true}
            placeholder={t('casinoGames.searchPopup.input.placeholder')}
            iconLeft={<Icon name="icons/general/action/search" size="m" />}
          />
          {isCasinoSearchWithFilter && isDesktop && (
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
        <Box top="xs" />
        <AText breed="R" size="s" color="input_help_txt">
          {t('casinoGames.searchPopup.input.hint')}
        </AText>
      </Box>

      {!isDesktop && isCasinoSearchWithFilter && (
        <MobileGamesFiltersSection
          feedName={feedName}
          isFeedLoaded={isFeedLoaded}
          filterData={filterData}
          withCategoriesFilter={isCasinoSearchWithCategoriesFilter}
          withProvidersFilter={isCasinoSearchWithProvidersFilter}
          onDrawerStateChange={onDrawerStateChange}
        />
      )}
      {(isFilterFilled || isSearchQueryFilled) && (
        <SearchInfo
          feedName={feedName}
          gamesAmount={totalGames}
          selectedCategories={selectedCategories}
          selectedProviders={selectedProviders}
          onApplyClickProviders={onApplyClickProviders}
          onApplyClickCategories={onApplyClickCategories}
          resetAllFilters={resetAllFiltersMemoized}
          onFilterItemClick={onFilterItemClick}
          providersFilter={providersFilter}
          categoriesFilter={categoriesFilter}
          isFilterFilled={isFilterFilled}
        />
      )}
      <Box
        direction="column"
        className={styles.gamesWrapper}
        ref={resultsBlock}
      >
        {isSearchResultContentVisible && (
          <SearchGamesResultContent
            gamesResult={gamesResult}
            loadGames={loadGames}
            isLoading={isLoading}
            config={config}
            debouncedQuery={debouncedQuery}
            onGameClick={handleLaunchGameClick}
          />
        )}
        {isBottomCategoryShown && (
          <Box className={styles.sectionWrapper}>
            <GamesSection
              config={config}
              title={t(bottomCategory?.title || '')}
              games={bottomCategoryGames}
              excludedBonusGamesList={excludedBonusGamesList}
              kind={2}
              logo={bottomCategory?.logoActive}
              isHideLastGamesColumn={isDesktop}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
};
