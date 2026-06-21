import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Box } from '@alf/uikit';
import {
  useComponentConfig,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  FAVORITE_CATEGORY,
  GamesControlsZustandProvider,
  IS_USE_PLEX_API,
  RECOMMENDED_CATEGORY,
  useCasinoSettings,
  useCategories,
  useCheckInHouseJpWinsWithDelay,
  useCollectionsFeedLoadingData,
  useGamesControlsZustandCtxActions,
  useGamesFeed,
  useGetExcludedWagerGamesIdList,
  useGetFeedName,
  useGetIsLobbyPage,
  useGetLobbyPageUrl,
  useGetURLFilters,
  useIsFeedDataLoaded,
  useLoadCasinoData,
  useLoadJackpotsFeedAndData,
  usePragmaticData,
  useShowInHouseJpWinNotificationInLobby
} from '@namespace/games';
import { IGamesConfig } from '@namespace/games/src/types';
import { getRootPath, scrollTo, waitForElement } from '@namespace/helpers';
import { LocalizedRedirect, useLocation } from '@namespace/i18n';
import { LangRoutes } from '@namespace/router';
import { useIsLoggedIn, useUserInfoLoaded } from '@namespace/user/src/store';
import {
  DEFAULT_PROVIDER_JP_REFETCH_DELAY_S,
  LOBBY_GAMES_SECTION_COUNT
} from '../../constants';
import { useFiltersSticky, useScrollToLobbyTop } from '../../hooks';
import CasinoCategoriesSidebar from '../CasinoCategoriesSidebar';
import FilteredCasinoGames from '../FilteredCasinoGames';
import { GamePreviewPopup } from '../GamePreviewPopup';
import MobileFilters from '../MobileFilters';
import { FilterSkelet } from './FilterSkelet';
import Lobby from './Lobby';

import styles from './index.module.css';

type GamesComponentProps = {
  config: IGamesConfig;
  pathname: string;
};

const Games = ({ config, pathname }: GamesComponentProps) => {
  const {
    showLobbyCategory = true,
    showInhouseJackpot,
    casinoType,
    widgetsList = [],
    jackpots = []
  } = config;
  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();
  const feedName = useGetFeedName(casinoType);
  const ref = useRef<HTMLDivElement>(null);
  const [sidebarContainer, setSidebarContainer] = useState(false);
  const [, selectedCategory] = useGetURLFilters(casinoType);
  const isLoggedIn = useIsLoggedIn();
  const { isProvidersLoaded } = useGamesFeed(feedName);
  const { isDesktop } = useDeviceStore();

  const { serviceName } = useCasinoSettings(casinoType);

  const { isCollectionsFeedLoading } =
    useCollectionsFeedLoadingData(casinoType);

  const path = pathname.replace(/\/+$/g, '');
  const categories = useCategories(feedName);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const isAllGames = path === lobbyPageUrl;
  const { login } = useGeneralRoutes();
  const { userInfoLoaded } = useUserInfoLoaded();
  const isFeedDataLoaded = useIsFeedDataLoaded(feedName) && userInfoLoaded;

  const isDataForFiltersLoaded =
    isFeedDataLoaded && (IS_USE_PLEX_API ? isProvidersLoaded : true);

  const isLobby = useGetIsLobbyPage(casinoType);
  const {
    pathsAliases,
    casinoProviderJpRefetchDelayS = DEFAULT_PROVIDER_JP_REFETCH_DELAY_S
  } = useOtherSettings();
  const gamesSidebarEl = document.getElementById('games-sidebar');

  useEffect(() => scrollTo({ timeout: 200 }), []);

  const controls = useMemo(
    () => ({
      serviceName,
      serviceURL: lobbyPageUrl,
      hasFavoriteButton: true
    }),
    [lobbyPageUrl, serviceName]
  );

  useEffect(() => {
    SET_GAMES_CONTROLS_STATE(controls);
  }, [controls, SET_GAMES_CONTROLS_STATE]);

  useGetExcludedWagerGamesIdList();
  useLoadJackpotsFeedAndData({
    jackpots,
    widgetsList,
    limit: 1,
    minJackpotsAmount: 2,
    updateInterval: casinoProviderJpRefetchDelayS * 1000
  });

  useCheckInHouseJpWinsWithDelay(showInhouseJackpot);
  useShowInHouseJpWinNotificationInLobby(showInhouseJackpot);

  // FYI: don't know why TS doesn't see that sticky might only be boolean
  const [sticky] = useFiltersSticky({ ref }) as [boolean];
  useScrollToLobbyTop({
    casinoType,
    ref,
    sticky
  });

  let sidebar = null;
  useEffect(() => {
    waitForElement('#games-sidebar').then(() => {
      if (!sidebarContainer) {
        setSidebarContainer(true);
      }
    });
  }, [sidebarContainer]);

  useEffect(() => {
    console.time('casino load');
  }, []);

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
    const redirectToFavoritesUrl = `${login}?${REDIRECT_PARAM}${lobbyPageUrl}/${FAVORITE_CATEGORY.id}`;
    return <LocalizedRedirect to={redirectToFavoritesUrl} />;
  }
  if (
    userInfoLoaded &&
    !isLoggedIn &&
    selectedCategory === RECOMMENDED_CATEGORY.id
  ) {
    return <LocalizedRedirect to={lobbyPageUrl} />;
  }

  if (isDesktop && sidebarContainer && gamesSidebarEl) {
    sidebar = createPortal(
      <CasinoCategoriesSidebar config={config} />,
      gamesSidebarEl
    );
  }
  return (
    <>
      <Box
        // casino-games-wrapper ID using for pragmatic logic
        id="casino-games-wrapper"
        direction="column"
        className={styles.games}
      >
        {sidebar}
        {!isDesktop &&
          (!isDataForFiltersLoaded ? (
            <FilterSkelet />
          ) : (
            <MobileFilters
              ref={ref}
              config={config}
              casinoType={casinoType}
              sticky={sticky}
            />
          ))}
        <Box
          className={styles.content}
          direction="column"
          ref={isDesktop ? ref : undefined}
        >
          {isLobby ? (
            <Lobby
              casinoType={casinoType}
              categories={categories}
              controls={controls}
              isFetching={!isFeedDataLoaded}
              config={config}
            />
          ) : (
            <FilteredCasinoGames
              controls={controls}
              config={config}
              isFetching={!isFeedDataLoaded || isCollectionsFeedLoading}
            />
          )}
        </Box>
      </Box>
      {!isDesktop && (
        <GamePreviewPopup
          casinoType={casinoType}
          config={config}
          lobbyPageUrl={lobbyPageUrl}
        />
      )}
    </>
  );
};

const GamesWrappedWithProvider = (props: GamesComponentProps) => (
  <GamesControlsZustandProvider>
    <Games {...props} />
  </GamesControlsZustandProvider>
);

// @TODO Ivan replace to more high level for all same components
// new TODO: delete this route logic if possible
const GamesRouteWrapper = () => {
  const config = useComponentConfig();
  const { casinoType } = config;
  const feedName = useGetFeedName(casinoType);

  usePragmaticData({ casinoType, defaultFeedName: feedName });
  useLoadCasinoData({
    feedNames: feedName,
    casinoType,
    limit: LOBBY_GAMES_SECTION_COUNT
  });

  const { pathname } = useLocation();
  const rootPath = getRootPath(pathname);

  return (
    <LangRoutes
      path={`${rootPath}/:categories?/*`}
      element={<GamesWrappedWithProvider pathname={pathname} config={config} />}
    />
  );
};

export default GamesRouteWrapper;
