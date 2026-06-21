import { useCallback, useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { getRootPath, scrollTo } from '@namespace/helpers';
import { LocalizedRedirect, useLocation } from '@namespace/i18n';
import { LangRoutes } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import FilteredCasinoGames from '../../common/FilteredCasinoGames';
import Filters from '../../common/Filters';
import GamePreviewModal from '../../common/Modals/GamePreview';
import {
  IS_USE_PLEX_API,
  LOBBY_GAMES_SECTION_COUNT,
  REAL_MODE
} from '../../constants';
import {
  GamesControlsZustandProvider,
  useGamesControlsZustandCtxActions
} from '../../gamesControlsStore';
import {
  useBlockPlayGameModal,
  useCasinoSettings,
  useCheckInHouseJpWinsWithDelay,
  useCollectionsFeedLoadingData,
  useGamesLiveData,
  useGetCasinoLobbyConfigs,
  useGetExcludedWagerGamesIdList,
  useGetFeedName,
  useGetGameURL,
  useGetIsLobbyPage,
  useGetLobbyPageUrl,
  useInHouseJackpot,
  useLoadCasinoData,
  useLoadJackpotsFeedAndData,
  useNavigateToGameLaunch,
  useQueryParamsObserver,
  useShowInHouseJpWinNotificationInLobby
} from '../../hooks';
import {
  useCategories,
  useGamesData,
  useGamesFeed,
  useGetProvidersIds,
  useIsFeedDataLoaded
} from '../../store';
import type { IGamesConfig } from '../../types';
import { FilterSkelet } from './FilterSkelet';
import Lobby from './Lobby';

import styles from './index.module.css';

type GamesProps = {
  config: IGamesConfig;
  pathname: string;
  isJackpotsFeedLoading?: boolean;
};

const Games = ({
  config,
  pathname,
  isJackpotsFeedLoading = false
}: GamesProps) => {
  const { showLobbyCategory = true, showInhouseJackpot, casinoType } = config;
  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();

  const { areGamesCardsMinimised } = useGetCasinoLobbyConfigs();

  const { isDesktop } = useDeviceStore();
  const gamesData = useGamesData();
  const feedName = useGetFeedName(casinoType);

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

  const params = useQueryParamsObserver();
  const popupGamePreviewId = params.get('popupGamePreviewId');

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

  useCheckInHouseJpWinsWithDelay(Boolean(showInhouseJackpot));
  useShowInHouseJpWinNotificationInLobby(Boolean(showInhouseJackpot));

  const onSearch = useCallback(
    (val: unknown) => {
      const idt = (val as { value?: string } | undefined)?.value;
      const dataMap = gamesData as Record<
        string,
        { provider: string; gameCode: string } | undefined
      >;
      if (idt && dataMap[idt]) {
        const { provider, gameCode } = dataMap[idt]!;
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

  if (isAllGames && !showLobbyCategory && categories.length) {
    return <LocalizedRedirect to={`${lobbyPageUrl}/${categories[0].id}`} />;
  }

  return (
    <>
      {popupGamePreviewId && !isDesktop && (
        <GamePreviewModal
          casinoType={casinoType}
          config={config}
          lobbyPageUrl={lobbyPageUrl}
        />
      )}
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
          <Filters
            categories={categories}
            onSearch={onSearch}
            config={{
              showProviders: config.showProviders,
              showSearch: config.showSearch,
              showFavoritesCategory: config.showFavoritesCategory,
              showRecommendedCategory: config.showRecommendedCategory,
              showLobbyCategory: config.showLobbyCategory,
              showProvidersTags: config.showProvidersTags
            }}
            providersIds={providersIds || []}
            lobbyPageUrl={lobbyPageUrl}
            casinoType={casinoType}
          />
        )}
        <Box
          className={clsx([
            styles.content,
            areGamesCardsMinimised && styles.lobbyMobileContent
          ])}
          direction="column"
          data-role="casino-main-container-wrapper"
        >
          {isLobby ? (
            <Lobby
              categories={categories}
              isFetching={
                !isFeedDataLoaded ||
                isCollectionsFeedLoading ||
                isJackpotsFeedLoading
              }
              config={config}
            />
          ) : (
            <FilteredCasinoGames
              config={config}
              isFetching={!isFeedDataLoaded || isCollectionsFeedLoading}
            />
          )}
        </Box>
      </Box>
    </>
  );
};

type GamesRouteWrapperProps = {
  id: string;
};

const GamesWrappedWithProvider = (props: GamesProps) => (
  <GamesControlsZustandProvider>
    <Games {...props} />
  </GamesControlsZustandProvider>
);

// @TODO Ivan replace to more high level for all same components
// new TODO: delete this route logic if possible
const GamesRouteWrapper = ({ id }: GamesRouteWrapperProps) => {
  const { config }: { config: IGamesConfig } = useConfig(id);
  const { jackpots = [], casinoType, widgetsList = [] } = config ?? {};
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
