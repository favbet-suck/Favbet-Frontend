import { useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useConfig, useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import {
  FAVORITE_CATEGORY,
  RECENTLY_PLAYED_CATEGORY,
  RECOMMENDED_CATEGORY,
  useCheckInHouseJpWinsWithDelay,
  useCollectionsFeedLoadingData,
  useGamesFeed,
  useGetExcludedWagerGamesIdList,
  useGetFeedName,
  useGetIsLobbyPage,
  useGetLobbyPageUrl,
  useGetURLFilters,
  useInHouseJackpot,
  useIsFeedDataLoaded,
  useLoadJackpots,
  useShowInHouseJpWinNotificationInLobby
} from '@namespace/games';
import { scrollTo } from '@namespace/helpers';
import { LocalizedRedirect, useLocation } from '@namespace/i18n';
import { useDynamicAuthRouterReplacer, useMatchPath } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { StickyMobileBlock } from '../../../../components/StickyMobileBlock';
import { useScrollToLobbyTop } from '../../hooks';
import useElementOnScreen from '../../hooks/useElementOnScreen';
import FilteredCasinoGames from '../FilteredCasinoGames';
import { Filters } from '../Filters';
import { FilterSkeleton } from './components/FilterSkeleton';
import { GameCategories } from './components/GameCategories';
import GamesLayout from './components/GamesLayout';
import { useLoadCasinoGames, useLobbyCategories } from './hooks';

const CasinoLobby = ({ config }) => {
  const { showLobbyCategory = true, showInhouseJackpot, casinoType } = config;

  const { pathname } = useLocation();

  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const feedName = useGetFeedName(casinoType);
  const { isProvidersLoaded } = useGamesFeed(feedName);

  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);

  const { isCollectionsFeedLoading } =
    useCollectionsFeedLoadingData(casinoType);

  const {
    pathsAliases,
    casinoLobbyPositions,
    isCasinoPaginationEnabled = false
  } = useOtherSettings();

  const path = pathname.replace(/\/+$/g, '');
  const categories = useLobbyCategories(feedName);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const isAllGames = path === lobbyPageUrl;
  const { login } = useGeneralRoutes();
  const isFeedDataLoaded = useIsFeedDataLoaded(feedName) && userInfoLoaded;

  const isDataForFiltersLoaded = isFeedDataLoaded && isProvidersLoaded;

  const isLobby = useGetIsLobbyPage(casinoType);

  const [ref, filtersOnScreen] = useElementOnScreen();

  const isLobbyFilteredCasinoGames =
    !isEmpty(
      useMatchPath([`${lobbyPageUrl}/:category`], {
        isReturnFullMatch: true
      })
    ) &&
    selectedCategory !== FAVORITE_CATEGORY.id &&
    selectedCategory !== RECENTLY_PLAYED_CATEGORY.id;

  const adjustDynamicAuthRoute = useDynamicAuthRouterReplacer();

  useEffect(() => scrollTo({ timeout: 200, behavior: 'smooth' }), []);

  useGetExcludedWagerGamesIdList();
  useLoadJackpots({ selectedProvider, selectedCategory });
  useInHouseJackpot(showInhouseJackpot);

  useCheckInHouseJpWinsWithDelay(showInhouseJackpot);
  useShowInHouseJpWinNotificationInLobby(showInhouseJackpot);

  useScrollToLobbyTop({
    casinoType,
    isLobbyFilteredCasinoGames,
    filtersOnScreen
  });

  const isLoading = !isFeedDataLoaded || isCollectionsFeedLoading;

  if (
    isLobby &&
    path === lobbyPageUrl &&
    pathsAliases &&
    pathsAliases['/'] === lobbyPageUrl
  ) {
    return <LocalizedRedirect to="/" />;
  }

  if (isAllGames && !showLobbyCategory && categories.length) {
    return <LocalizedRedirect to={`${lobbyPageUrl}/${categories[0].id}`} />;
  }

  if (
    userInfoLoaded &&
    !isLoggedIn &&
    selectedCategory === FAVORITE_CATEGORY.id
  ) {
    const authRoute = adjustDynamicAuthRoute(login);

    return (
      <LocalizedRedirect
        to={`${authRoute}?${REDIRECT_PARAM}${lobbyPageUrl}/${FAVORITE_CATEGORY.id}`}
      />
    );
  }
  if (
    userInfoLoaded &&
    !isLoggedIn &&
    selectedCategory === RECOMMENDED_CATEGORY.id
  ) {
    return <LocalizedRedirect to={lobbyPageUrl} />;
  }

  return (
    <>
      <Box direction="column" ref={ref}>
        <StickyMobileBlock>
          {(isLobby || isLobbyFilteredCasinoGames) &&
            (!isDataForFiltersLoaded ? (
              <FilterSkeleton key="filter-skelet" />
            ) : (
              <Filters
                key="filters"
                config={config}
                casinoType={casinoType}
                isLoading={!isDataForFiltersLoaded}
              />
            ))}
        </StickyMobileBlock>
      </Box>

      <GamesLayout key={pathname} config={config} isLoading={isLoading}>
        {isLobby ? (
          <GameCategories
            config={config}
            categories={categories}
            isScrollEnabled={isCasinoPaginationEnabled && isFeedDataLoaded}
            sortingPositions={casinoLobbyPositions}
          />
        ) : (
          <FilteredCasinoGames
            config={config}
            disableTitle={isLobbyFilteredCasinoGames}
            isFetching={!isFeedDataLoaded || isCollectionsFeedLoading}
          />
        )}
      </GamesLayout>
    </>
  );
};

const CasinoLobbyRouteWrapper = ({ id }) => {
  const { config = {} } = useConfig(id);
  const { casinoType } = config;

  useLoadCasinoGames(casinoType);

  return <CasinoLobby config={config} />;
};

export default CasinoLobbyRouteWrapper;
