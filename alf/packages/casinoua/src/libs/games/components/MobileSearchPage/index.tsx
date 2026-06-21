import { useCallback, useEffect, useState } from 'react';
import { matchPath } from 'react-router';
import { isEmpty } from 'lodash-es';
import { AText, Box, Input } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  IS_USE_PLEX_API,
  MIN_GAMES_SEARCH_QUERY_LENGTH,
  useCasinoSearchLogAction,
  useCategory,
  useExcludedActiveBonusGamesList,
  useFailedToLoadErrorNotification,
  useGetExcludedWagerGamesIdList,
  useGetFeedCategoryGames,
  useGetFeedName,
  useGetGameGoBack,
  useGetLobbyPageUrl,
  useIsFeedDataLoaded,
  useLoadCasinoFeed,
  useLoadFavoritesList,
  useLoadFeedProviders,
  useScrollToPrevGamesPosition,
  useSearchFilter,
  useSearchGames
} from '@namespace/games';
import { CasinoTypeUnion, IGamesConfig } from '@namespace/games/src/types';
import {
  scrollTo,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useAddSearchParams } from '@namespace/router';
import { useSearchParams } from '@namespace/router/src/hooks/useSearchParams';
import {
  GAMES_LIST_PAGE_SIZE,
  PLEX_MOBILE_SEARCH_MAX_GAMES_PAGES_LIMIT
} from '../../constants';
import { GamePreviewPopup } from '../GamePreviewPopup';
import { GamesSection } from '../GamesSection';
import { SearchGamesResultContent } from '../SearchPopup/Content/SearchGamesResultContent';
import SearchInfo from '../SearchPopup/Content/SearchInfo/index.jsx';
import { MobileGamesFiltersSection } from '../SearchPopup/Mobile';
import { getGamesListId } from './utils/getGamesListId';
import { useCasinoGamesSearchPagination } from './useCasinoGamesSearchPagination';

import styles from './index.module.css';

type MobileSearchPageProps = {
  casinoType: CasinoTypeUnion;
  config: IGamesConfig;
};

export const MobileSearchPage = ({
  casinoType,
  config
}: MobileSearchPageProps) => {
  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();
  const otherSettings = useOtherSettings();
  const { casinoSearchBottomCategory = {} } = otherSettings;
  const casinoSearchBottomCategoryName = casinoSearchBottomCategory[casinoType];
  const {
    query: searchParamsQuery,
    providers = [],
    categories = []
  } = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParamsQuery || '');
  const feedName = useGetFeedName(casinoType);
  const errorCallback = useFailedToLoadErrorNotification();
  const { pathname } = useLocation();
  const addSearchParams = useAddSearchParams();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const goBack = useGetGameGoBack(lobbyPageUrl);
  const { gamesSearch } = useGeneralRoutes();

  useLoadCasinoFeed({
    feedNames: feedName,
    limit: GAMES_LIST_PAGE_SIZE,
    errorCallback
  });

  useLoadFavoritesList(casinoType);
  useLoadFeedProviders({
    feedName,
    limit: 1
  });
  useGetExcludedWagerGamesIdList();

  const bottomCategory = useCategory(casinoSearchBottomCategoryName, feedName);
  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();
  const isFeedLoaded = useIsFeedDataLoaded(feedName);

  const bottomCategoryGames = useGetFeedCategoryGames(
    casinoSearchBottomCategoryName,
    feedName
  );
  const { isDesktop } = useDeviceStore();

  const { page, handlePageChange } = useCasinoGamesSearchPagination(true);

  const filterData = useSearchFilter(handlePageChange, {
    providers: typeof providers === 'string' ? [providers] : providers,
    categories: typeof categories === 'string' ? [categories] : categories
  });
  const { resetAllFilters, filterState } = filterData;

  const { gamesFilterConfig = {} } = otherSettings;
  const {
    isCasinoSearchWithCategoriesFilter = false,
    isCasinoSearchWithProvidersFilter = false
  } = gamesFilterConfig[casinoType] ?? {};

  const isCasinoSearchWithFilter =
    isCasinoSearchWithCategoriesFilter || isCasinoSearchWithProvidersFilter;

  const onSearchQueryChange = useCallback(
    (newValue: string) => {
      setSearchQuery(newValue);
      handlePageChange?.(1);
    },
    [setSearchQuery, handlePageChange]
  );

  const onSearch: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    onSearchQueryChange(e.target.value);
  };

  const onResetAllFilters = useCallback(() => {
    resetAllFilters();
    scrollTo();
    addSearchParams({
      providers: undefined,
      categories: undefined,
      page: undefined
    });
  }, [resetAllFilters, searchQuery]);

  const {
    gamesResult,
    debouncedQuery,
    loadGames: originalLoadGames,
    isLoading,
    totalGames,
    areGamesFiltered,
    isAllGamesLoaded
  } = useSearchGames({
    feedName,
    query: typeof searchQuery === 'string' ? searchQuery : searchQuery[0],
    pageSize: GAMES_LIST_PAGE_SIZE,
    filterState,
    initialPageFromUrl: true,
    maxGamesPagesLimit: PLEX_MOBILE_SEARCH_MAX_GAMES_PAGES_LIMIT
  });

  const isBottomCategoryShown =
    casinoSearchBottomCategoryName &&
    !!bottomCategoryGames?.length &&
    !gamesResult?.length;

  // Custom loadGames function that updates URL page for infinite scroll
  const loadGames = useCallback(() => {
    const currentPage = page || 1;
    const nextPage = currentPage + 1;

    if (isAllGamesLoaded) {
      return;
    }

    handlePageChange?.(nextPage);
    originalLoadGames();
  }, [page, handlePageChange, originalLoadGames, isAllGamesLoaded]);

  const gamesListId = getGamesListId(
    debouncedQuery,
    filterState,
    bottomCategory
  );

  const isCurrentSearchPath = !isEmpty(
    matchPath({ path: `/:service${gamesSearch}`, end: true }, pathname)
  );

  useEffect(() => {
    if (!isCurrentSearchPath) {
      return;
    }

    // if initial page is more than maxPage(5 for ua13) - reset autoscroll
    if (
      IS_USE_PLEX_API &&
      page &&
      page > PLEX_MOBILE_SEARCH_MAX_GAMES_PAGES_LIMIT &&
      !gamesResult?.length
    ) {
      setSessionStorageValue(
        SESSION_STORAGE_KEYS.CASINO_PREV_PAGE_SCROLL_TOP,
        0
      );
    }

    // if initial page is more than maxPage(5 for ua13) - reset page to 1st
    // Plex cant load more than 200 games at once
    addSearchParams({
      query: debouncedQuery,
      ...(IS_USE_PLEX_API &&
      page &&
      page > PLEX_MOBILE_SEARCH_MAX_GAMES_PAGES_LIMIT &&
      !gamesResult?.length
        ? { page: 1 }
        : {})
    });
  }, [debouncedQuery, isCurrentSearchPath]);

  useEffect(() => {
    if (debouncedQuery?.length >= MIN_GAMES_SEARCH_QUERY_LENGTH) {
      logAmplitude({
        actionName: LOG_ACTIONS.SEARCH_INPUT,
        isMatchPath: true
      });
    }
  }, [debouncedQuery, logAmplitude]);

  useEffect(() => {
    // scroll to top on valid search query change
    if (
      debouncedQuery &&
      debouncedQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH
    ) {
      scrollTo();
    }
  }, [debouncedQuery]);

  const isFilterFilled = !!(
    filterState.categories.length || filterState.providers.length
  );

  const isScrollToPrevPositionEnabled = !!(
    isFeedLoaded &&
    !isLoading &&
    ((!debouncedQuery && !searchQuery) || gamesResult?.length)
  );

  useEffect(() => {
    // need manually scroll to top, because "/casino/:category" route used in routesWithDisabledAutoScroll
    // and casino/search matches this route. maybe need to use another route in this case

    if (!searchParamsQuery) {
      scrollTo({ timeout: 200 });
    }
  }, []);

  useScrollToPrevGamesPosition(
    gamesListId,
    isScrollToPrevPositionEnabled,
    casinoType,
    undefined,
    [],
    true // Prevent multiple restorations when filters change
  );

  const { handleLaunchGameClick, handleGoBackClick } = useCasinoSearchLogAction(
    typeof searchQuery === 'string' ? searchQuery : searchQuery[0],
    casinoType,
    gamesResult?.length || 0,
    filterState
  );

  const handleGoBack = useCallback(() => {
    handleGoBackClick();
    goBack();
  }, [goBack, handleGoBackClick]);

  const isSearchQueryFilled =
    debouncedQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH;

  const isSearchResultContentVisible =
    isLoading || ((isFilterFilled || isSearchQueryFilled) && areGamesFiltered);

  return (
    <Box className={styles.mobileSearchPage}>
      <Box className={styles.header} direction="column">
        <Box justify="between" className={styles.headerTopContent}>
          <AText breed="RU" size="m" color="txt_color_1">
            {t('casinoGames.searchPopup.title')}
          </AText>
          <Box className={styles.closeButton} onClick={handleGoBack}>
            <Icon
              name="icons/general/action/close"
              size="l"
              color="txt_color_1"
            />
          </Box>
        </Box>

        <Box className={styles.headerFilterContent} direction="column">
          <Box margin="m 0 m 0" direction="column">
            <Box>
              <Input
                size="s"
                type="text"
                // @ts-expect-error always a string
                value={searchQuery}
                onChange={onSearch}
                clearable={true}
                autoFocus={true}
                placeholder={t('casinoGames.searchPopup.input.placeholder')}
                iconLeft={<Icon name="icons/general/action/search" size="m" />}
              />
            </Box>
            <Box top="xs" />
            <AText breed="R" size="s" color="input_help_txt">
              {t('casinoGames.searchPopup.input.hint')}
            </AText>
          </Box>

          {isCasinoSearchWithFilter && (
            <MobileGamesFiltersSection
              feedName={feedName}
              isFeedLoaded={isFeedLoaded}
              filterData={filterData}
              withCategoriesFilter={isCasinoSearchWithCategoriesFilter}
              withProvidersFilter={isCasinoSearchWithProvidersFilter}
              onDrawerStateChange={() => {}}
            />
          )}
          {(isFilterFilled || isSearchQueryFilled) && (
            // @ts-expect-error TODO: waiting for prop types
            <SearchInfo
              feedName={feedName}
              gamesAmount={totalGames}
              resetAllFilters={onResetAllFilters}
              isFilterFilled={isFilterFilled}
            />
          )}
        </Box>
      </Box>

      <Box
        flex="1"
        direction="column"
        padding="0 m ms m"
        className={styles.general}
      >
        <Box
          direction="column"
          className={styles.gamesWrapper}
          id={gamesListId}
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
        </Box>
        {isBottomCategoryShown && (
          <Box className={styles.sectionWrapper}>
            <GamesSection
              config={config}
              title={t(bottomCategory?.title || '')}
              games={bottomCategoryGames || []}
              excludedBonusGamesList={excludedBonusGamesList}
              kind={2}
              logo={bottomCategory?.logoActive}
              isHideLastGamesColumn={isDesktop}
            />
          </Box>
        )}
      </Box>

      <GamePreviewPopup
        casinoType={casinoType}
        config={config}
        lobbyPageUrl={lobbyPageUrl}
      />
    </Box>
  );
};
