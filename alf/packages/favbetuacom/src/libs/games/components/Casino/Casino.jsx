import { useCallback, useEffect, useMemo, useRef } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useConfig, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  CASINO_TYPE,
  FilteredCasinoGames,
  FilterSkelet,
  GamePreviewModal,
  GamesControlsZustandProvider,
  IS_USE_PLEX_API,
  Lobby,
  LOBBY_GAMES_SECTION_COUNT,
  REAL_MODE,
  useBlockPlayGameModal,
  useCasinoSettings,
  useCategories,
  useCheckInHouseJpWinsWithDelay,
  useCollectionsFeedLoadingData,
  useGamesControlsZustandCtxActions,
  useGamesData,
  useGamesFeed,
  useGamesLiveData,
  useGetExcludedWagerGamesIdList,
  useGetFeedName,
  useGetGameURL,
  useGetIsLobbyPage,
  useGetLobbyPageUrl,
  useGetProvidersIds,
  useInHouseJackpot,
  useIsFeedDataLoaded,
  useLoadCasinoData,
  useLoadJackpotsFeedAndData,
  useNavigateToGameLaunch,
  useQueryParamsObserver,
  useShowInHouseJpWinNotificationInLobby
} from '@namespace/games';
import { getRootPath, scrollTo } from '@namespace/helpers';
import { LocalizedRedirect, useLocation } from '@namespace/i18n';
import { LangRoutes } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import {
  useDepositSystemBonusesOnCasinoLobby,
  useFiltersSticky,
  useScrollToLobbyTop
} from '../../hooks';
import { CasinoFilters } from '../CasinoFilters';

import styles from './index.module.css';

const Games = ({ config, pathname, isJackpotsFeedLoading = false }) => {
  const { showLobbyCategory = true, showInhouseJackpot, casinoType } = config;
  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();
  const { isGameCardsMinimisedConfig = false, pathsAliases } =
    useOtherSettings();
  const { isDesktop, isMobile } = useDeviceStore();
  const gamesData = useGamesData();
  const filtersRef = useRef(null);
  // FYI: don't know why TS doesn't see that sticky might only be boolean
  const [sticky] = useFiltersSticky({ ref: filtersRef });
  useScrollToLobbyTop({
    casinoType,
    ref: filtersRef,
    sticky
  });
  const feedName = useGetFeedName(casinoType);
  const params = useQueryParamsObserver();
  const popupGamePreviewId = params.get('popupGamePreviewId');

  const providersIds = useGetProvidersIds(feedName);
  const path = pathname.replace(/\/+$/g, '');

  const categories = useCategories(feedName);
  const getGameURL = useGetGameURL();
  const navigateToGameLaunch = useNavigateToGameLaunch();
  const { serviceName } = useCasinoSettings(casinoType);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const {
    checkIfAvailableToPlayRealAndHandleBlockerModal,
    BlockGameModalNode,
    isOpen
  } = useBlockPlayGameModal();
  const isAllGames = path === lobbyPageUrl;

  const { userInfoLoaded } = useUserInfoLoaded();
  const { isProvidersLoaded } = useGamesFeed(feedName);

  const isFeedDataLoaded = useIsFeedDataLoaded(feedName) && userInfoLoaded;

  const { isCollectionsFeedLoading } =
    useCollectionsFeedLoadingData(casinoType);

  const isDataForFiltersLoaded =
    isFeedDataLoaded && (IS_USE_PLEX_API ? isProvidersLoaded : true);

  const isLobby = useGetIsLobbyPage(casinoType);

  useEffect(() => scrollTo({ timeout: 200 }), []);

  const controls = useMemo(
    () => ({
      serviceName,
      serviceURL: lobbyPageUrl,
      hasFavoriteButton: true,
      checkIfAvailableToPlayRealAndHandleBlockerModal,
      isBlockGamePlayModalOpen: isOpen
    }),
    [
      lobbyPageUrl,
      serviceName,
      checkIfAvailableToPlayRealAndHandleBlockerModal,
      isOpen
    ]
  );

  useEffect(() => {
    SET_GAMES_CONTROLS_STATE(controls);
  }, [controls, SET_GAMES_CONTROLS_STATE]);

  useGetExcludedWagerGamesIdList();
  useInHouseJackpot(showInhouseJackpot);

  useCheckInHouseJpWinsWithDelay(showInhouseJackpot);
  useShowInHouseJpWinNotificationInLobby(showInhouseJackpot);

  const onSearch = useCallback(
    ({ value: idt } = {}) => {
      if (gamesData[idt]) {
        const { provider, gameCode } = gamesData[idt];
        const link = getGameURL({
          gameCode,
          gameProvider: provider,
          playMode: REAL_MODE,
          serviceURL: lobbyPageUrl,
          type: isDesktop ? 'launch' : 'preview'
        });
        navigateToGameLaunch(link);
      }
    },
    [gamesData, getGameURL, lobbyPageUrl, isDesktop, navigateToGameLaunch]
  );

  const casinoLobbyBonusesData = useDepositSystemBonusesOnCasinoLobby(
    casinoType === CASINO_TYPE.CASINO,
    isMobile
  );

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

  return (
    <>
      {BlockGameModalNode}
      <Box
        // casino-games-wrapper ID using for pragmatic logic
        id="casino-games-wrapper"
        direction="column"
        className={styles.games}
      >
        {!isDataForFiltersLoaded ? (
          <FilterSkelet underBlockShow={!isDesktop} />
        ) : (
          <CasinoFilters
            ref={filtersRef}
            categories={categories}
            onSearch={onSearch}
            config={config}
            providersIds={providersIds}
            lobbyPageUrl={lobbyPageUrl}
            casinoType={casinoType}
            sticky={sticky}
          />
        )}
        <Box
          className={clsx([
            styles.content,
            isGameCardsMinimisedConfig && styles.lobbyMobileContent
          ])}
          direction="column"
          data-role="casino-main-container-wrapper"
        >
          {isLobby ? (
            <Lobby
              casinoType={casinoType}
              categories={categories}
              controls={controls}
              isFetching={!isFeedDataLoaded}
              config={config}
              casinoLobbyBonusesData={casinoLobbyBonusesData}
            />
          ) : (
            <FilteredCasinoGames
              controls={controls}
              config={config}
              isFetching={
                !isFeedDataLoaded ||
                isCollectionsFeedLoading ||
                isJackpotsFeedLoading
              }
            />
          )}
        </Box>
      </Box>
      {popupGamePreviewId && !isDesktop && (
        <GamePreviewModal
          casinoType={casinoType}
          config={config}
          lobbyPageUrl={lobbyPageUrl}
        />
      )}
    </>
  );
};

const GamesWrappedWithProvider = (props) => (
  <GamesControlsZustandProvider>
    <Games {...props} />
  </GamesControlsZustandProvider>
);

// @TODO Ivan replace to more high level for all same components
// new TODO: delete this route logic if possible
const GamesRouteWrapper = ({ id }) => {
  const { config = {} } = useConfig(id);
  const { jackpots = [], casinoType, widgetsList = [] } = config;
  const feedName = useGetFeedName(casinoType);

  useGamesLiveData(casinoType, feedName);
  useLoadCasinoData({
    feedNames: feedName,
    casinoType,
    limit: LOBBY_GAMES_SECTION_COUNT
  });
  const { isJackpotsFeedLoading } = useLoadJackpotsFeedAndData({
    jackpots,
    widgetsList
  });

  const { pathname } = useLocation();
  const rootPath = getRootPath(pathname);

  return (
    <LangRoutes
      path={`${rootPath}/:categories?/*`}
      element={
        <GamesWrappedWithProvider
          pathname={pathname}
          config={config}
          isJackpotsFeedLoading={isJackpotsFeedLoading}
        />
      }
    />
  );
};

export default GamesRouteWrapper;
