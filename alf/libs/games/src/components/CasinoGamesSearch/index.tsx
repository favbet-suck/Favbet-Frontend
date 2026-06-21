import { useCallback, useEffect, useMemo, useState } from 'react';
import { matchPath } from 'react-router';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, Button, Search } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import {
  useComponentConfig,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  scrollTo,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useAddSearchParams } from '@namespace/router';
import { useSearchParams } from '@namespace/router/src/hooks/useSearchParams';
import { CasinoSearchBackHeader } from '../../common/CasinoSearchBackHeader';
import GamePreviewModal from '../../common/Modals/GamePreview';
import { useHandleRandomGamePicker } from '../../common/RandomGamePicker/useHandleRandomGamePicker';
import {
  IS_USE_PLEX_API,
  LOBBY_GAMES_SECTION_COUNT,
  MIN_GAMES_SEARCH_QUERY_LENGTH,
  PLEX_MOBILE_SEARCH_MAX_GAMES_PAGES_LIMIT
} from '../../constants';
import {
  GamesControlsZustandProvider,
  useGamesControlsZustandCtxActions
} from '../../gamesControlsStore';
import {
  useBlockPlayGameModal,
  useCasinoSearchLogAction,
  useFailedToLoadErrorNotification,
  useGamesLiveData,
  useGetCasinoLobbyConfigs,
  useGetExcludedWagerGamesIdList,
  useGetFeedName,
  useGetLobbyPageUrl,
  useGetRandomGamePopupConfig,
  useGetSearchHistory,
  useLoadCasinoFeed,
  useLoadFavoritesList,
  useLoadLiveRtpGames,
  useLoadRecentlyPlayed,
  useQueryParamsObserver,
  useScrollToPrevGamesPosition,
  useSearchFilter,
  useSearchGames
} from '../../hooks';
import { useLoadFeedProviders } from '../../hooks/useLoadFeedProviders';
import { useLoadRecommendedGames } from '../../hooks/useLoadRecommendedGames';
import { useLoadWagerSlotsGames } from '../../hooks/useLoadWagerSlotsGames';
import type { OnGameClick } from '../../types';
import { GamesFiltersSection } from './components/Mobile';
import BottomCategoryGamesList from './components/Shared/BottomCategoryGamesList';
import { getGamesListId } from './utils/getGamesListId';
import { SearchHistory } from './SearchHistory';
import { SearchResultGames } from './SearchResultGames';
import { useCasinoGamesSearchPagination } from './useCasinoGamesSearchPagination';
import { useGameListCommonProps } from './useGameListCommonProps';
import { useRecommendedGamesCasinoSearch } from './useRecommendedGamesCasinoSearch';

import styles from './index.module.css';

const CasinoGamesSearch = () => {
  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();

  const errorCallback = useFailedToLoadErrorNotification();
  const config = useComponentConfig();

  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();
  const gameListCommonProps = useGameListCommonProps();
  const { casinoType, controls: controlsProps } = gameListCommonProps;
  const {
    checkIfAvailableToPlayRealAndHandleBlockerModal,
    BlockGameModalNode
  } = useBlockPlayGameModal();

  const controls = useMemo(
    () => ({
      ...controlsProps,
      checkIfAvailableToPlayRealAndHandleBlockerModal
    }),
    [controlsProps, checkIfAvailableToPlayRealAndHandleBlockerModal]
  );

  useEffect(() => {
    SET_GAMES_CONTROLS_STATE(controls);
  }, [controls, SET_GAMES_CONTROLS_STATE]);

  const feedName = useGetFeedName(casinoType);
  const params = useQueryParamsObserver();
  const popupGamePreviewId = params.get('popupGamePreviewId');

  const { query: searchParamsQuery }: { query?: string } = useSearchParams();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  useLoadRecommendedGames({ casinoType, feedName });
  useLoadWagerSlotsGames(feedName, LOBBY_GAMES_SECTION_COUNT);

  const recommendedCategory = useRecommendedGamesCasinoSearch();

  const { isLoaded: isCategoriesLoaded } = useLoadCasinoFeed({
    feedNames: feedName,
    limit: LOBBY_GAMES_SECTION_COUNT,
    errorCallback
  });

  const randomGamePopupConfig = useGetRandomGamePopupConfig();

  const { areRecentlyGamesLoaded } = useLoadRecentlyPlayed(casinoType, {
    feedName,
    limit: LOBBY_GAMES_SECTION_COUNT,
    isShowRecentlyPlayedCategoryByDefault:
      randomGamePopupConfig?.isEnabled &&
      randomGamePopupConfig?.allowedCasinoTypes?.includes(casinoType)
  });

  useLoadFeedProviders({
    feedName,
    limit: 1
  });
  const isFeedLoaded = isCategoriesLoaded;
  useGamesLiveData(casinoType, feedName);
  useGetExcludedWagerGamesIdList();
  useLoadLiveRtpGames(feedName);

  const {
    gamesFilterConfig = {},
    casinoSearchBottomCategory = {}
  }: {
    gamesFilterConfig?: Record<
      string,
      {
        isCasinoSearchWithCategoriesFilter?: boolean;
        isCasinoSearchWithProvidersFilter?: boolean;
      }
    >;
    casinoSearchBottomCategory?: Record<
      string,
      string | { userCategory: string; guestCategory: string }
    >;
  } = useOtherSettings();
  const { areGamesCardsMinimised } = useGetCasinoLobbyConfigs();
  const { isDesktop } = useDeviceStore();

  const {
    isCasinoSearchWithCategoriesFilter = false,
    isCasinoSearchWithProvidersFilter = false
  } = gamesFilterConfig?.[casinoType] ?? {};
  const isCasinoSearchWithFilter =
    isCasinoSearchWithCategoriesFilter || isCasinoSearchWithProvidersFilter;

  const [query, setQuery] = useState(searchParamsQuery || '');
  const { pathname } = useLocation();
  const addSearchParams = useAddSearchParams();

  const { gamesSearch } = useGeneralRoutes();

  useLoadFavoritesList(casinoType);

  const { page = 1, handlePageChange = () => {} } =
    useCasinoGamesSearchPagination(true);

  const filterData = useSearchFilter(handlePageChange);

  const { resetAllFilters, filterState } = filterData;

  const {
    gamesResult,
    debouncedQuery,
    isLoading: isPlexLoading,
    loadGames,
    isAllGamesLoaded,
    totalGames,
    areGamesFiltered = true
  } = useSearchGames({
    feedName,
    query,
    filterState
    // initialPageFromUrl removed from args
  });

  const {
    searchesList,
    onGameClick,
    searchListTitle,
    selectedSearch,
    resetSelectedSearchItem,
    onSearchItemClick
  } = useGetSearchHistory(casinoType, query);

  const {
    RandomGamePickerNode,
    isRandomGamePickerAllowed,
    openRandomGamePickerModal
  } = useHandleRandomGamePicker({
    casinoType,
    withAutoOpen: false
  });

  const gamesListId = getGamesListId(
    debouncedQuery,
    filterState,
    recommendedCategory
  );

  const isCurrentSearchPath = !isEmpty(
    matchPath({ path: `/:service${gamesSearch}`, end: true }, pathname)
  );

  useEffect(() => {
    if (!isCurrentSearchPath) {
      return;
    }

    // if initial page is more than maxPage(5) - reset autoscroll
    if (
      IS_USE_PLEX_API &&
      page > PLEX_MOBILE_SEARCH_MAX_GAMES_PAGES_LIMIT &&
      !gamesResult?.length
    ) {
      setSessionStorageValue(
        SESSION_STORAGE_KEYS.CASINO_PREV_PAGE_SCROLL_TOP,
        0
      );
    }

    // if initial page is more than maxPage(5) - reset page to 1st
    // Plex cant load more than 200 games at once
    addSearchParams({
      query: debouncedQuery,
      ...(IS_USE_PLEX_API &&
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
  }, [debouncedQuery]);

  const isFilterFilled = !!(
    filterState.categories.length || filterState.providers.length
  );

  const isScrollToPrevPositionEnabled = !!(
    isFeedLoaded &&
    !isFilterFilled &&
    !isPlexLoading &&
    ((!debouncedQuery && !query) || gamesResult?.length)
  );

  useEffect(() => {
    if (!searchParamsQuery) {
      scrollTo({ timeout: 200 });
    }
  }, []);

  useScrollToPrevGamesPosition(
    gamesListId,
    isScrollToPrevPositionEnabled,
    casinoType
  );

  const { handleGoBackClick, handleLaunchGameClick } = useCasinoSearchLogAction(
    query,
    casinoType,
    gamesResult?.length || 0,
    filterState
  );

  const onGameClickInhanced: OnGameClick = (payload) => {
    onGameClick();
    handleLaunchGameClick(payload);
  };

  const onSearchQueryChange = useCallback(
    (newValue: string) => {
      setQuery(newValue);
      handlePageChange?.(1);
      resetSelectedSearchItem();
    },
    [setQuery, handlePageChange, resetSelectedSearchItem]
  );

  const onChangePage = useCallback(
    (newPage: number) => {
      if (!isFilterFilled) {
        handlePageChange?.(newPage);
      }
      loadGames?.();
    },
    [isFilterFilled, handlePageChange, loadGames]
  );

  const isSearchQueryFilled =
    debouncedQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH;

  const isSearchResultGamesVisible =
    isPlexLoading ||
    ((isFilterFilled || isSearchQueryFilled) && areGamesFiltered);

  const isAnyOfQueriesFilledValid =
    query.length >= MIN_GAMES_SEARCH_QUERY_LENGTH ||
    debouncedQuery.length >= MIN_GAMES_SEARCH_QUERY_LENGTH;

  const isBottomCategoryGamesListShown =
    !gamesResult?.length &&
    ((isAnyOfQueriesFilledValid && areGamesFiltered) ||
      !isAnyOfQueriesFilledValid);

  return (
    <>
      {RandomGamePickerNode}
      {BlockGameModalNode}
      <CasinoSearchBackHeader
        lobbyUrl={lobbyPageUrl}
        onGoBack={handleGoBackClick}
      />
      <Box>
        <Search
          setQuery={onSearchQueryChange}
          query={query}
          minQueryLength={MIN_GAMES_SEARCH_QUERY_LENGTH}
          isAutofocus={!searchParamsQuery}
          usePopover={false}
          haveToCloseOutsideClick={false}
          placeholder={t('casinoGames.searchplaceholder')}
          classNames={{
            wrapperClass: styles.searchInputWrapper
          }}
        />
        {isRandomGamePickerAllowed && areRecentlyGamesLoaded && (
          <Button
            size="l"
            actionType="color2"
            iconOnly={true}
            iconRight={<Icon name="icons/casino/item/randomGame" />}
            onClick={openRandomGamePickerModal}
          />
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
      {isCasinoSearchWithFilter && (
        <GamesFiltersSection
          feedName={feedName}
          isFeedLoaded={Boolean(isFeedLoaded)}
          filterData={filterData}
          withCategoriesFilter={isCasinoSearchWithCategoriesFilter}
          withProvidersFilter={isCasinoSearchWithProvidersFilter}
        />
      )}
      {isFilterFilled || isSearchQueryFilled ? (
        <Box
          className={clsx([
            styles.foundTitleSection,
            areGamesCardsMinimised &&
              !isDesktop &&
              styles.foundTitleSectionMinimised
          ])}
          data-role="search-info-result-container"
        >
          <AText
            breed="BU"
            size="l"
            color="txt_color_3"
            data-role="games-found-total"
          >
            {`${t('web.games.search.found')}: ${totalGames || 0} ${t(
              'web.games.search.found.games'
            )}`}
          </AText>
          {isFilterFilled && (
            <Button
              intent="quaternary"
              onClick={resetAllFilters}
              className={styles.resetButton}
              data-role="reset-filter-button"
            >
              <AText breed="BU" size="l" data-role="reset-filter-text">
                {t('web.games.search.filters.reset')}
              </AText>
            </Button>
          )}
        </Box>
      ) : null}

      {isSearchResultGamesVisible && (
        <SearchResultGames
          isFeedLoaded={Boolean(isFeedLoaded)}
          games={gamesResult}
          gamesListId={gamesListId}
          onGameClick={onGameClickInhanced}
          page={page}
          onChangePage={onChangePage}
          casinoType={casinoType}
          isPlexAllGamesLoaded={isAllGamesLoaded}
          isPlexLoading={isPlexLoading}
          areGamesFiltered={areGamesFiltered}
        />
      )}
      {isBottomCategoryGamesListShown && (
        <BottomCategoryGamesList
          casinoSearchBottomCategory={casinoSearchBottomCategory}
          feedName={feedName}
          casinoType={casinoType}
          isGamesResultEmpty={!gamesResult?.length}
          recommendedCategory={recommendedCategory ?? undefined}
        />
      )}
      {popupGamePreviewId && !isDesktop && (
        <GamePreviewModal
          casinoType={casinoType}
          config={config}
          lobbyPageUrl={lobbyPageUrl}
          onGameLaunch={onGameClickInhanced}
        />
      )}
    </>
  );
};

const CasinoGamesSearchWrappedWithProvider = (
  props: Record<string, unknown>
) => (
  <GamesControlsZustandProvider>
    <CasinoGamesSearch {...props} />
  </GamesControlsZustandProvider>
);

export default CasinoGamesSearchWrappedWithProvider;
