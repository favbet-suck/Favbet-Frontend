import { useEffect } from 'react';
import { isEmpty } from 'lodash-es';
import { useConfig, useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  CASINO_TYPE,
  FAVORITE_CATEGORY,
  RECOMMENDED_CATEGORY,
  useCasinoSettings,
  useCheckInHouseJpWinsWithDelay,
  useGetExcludedWagerGamesIdList,
  useGetFeedName,
  useGetIsLobbyDataLoaded,
  useGetIsLobbyPage,
  useGetLobbyPageUrl,
  useGetURLFilters,
  useInHouseJackpot,
  useIsFeedLoaded,
  useLoadCasinoData,
  useLoadJackpots,
  useLoadRecentlyPlayed,
  usePragmaticData,
  useShowInHouseJpWinNotificationInLobby
} from '@namespace/games';
import { scrollTo } from '@namespace/helpers';
import { LocalizedRedirect, useLocation } from '@namespace/i18n';
import { useMatchPath } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import {
  GAMES_LIST_PAGE_SIZE,
  LOBBY_GAMES_SECTION_COUNT
} from '../../constants';
import { useScrollToLobbyTop } from '../../hooks';
import FilteredCasinoGames from '../FilteredCasinoGames';
import Games from './components/Games';
import Lobby from './components/Lobby';
import { useLobbyCategories } from './hooks';

const CasinoGames = ({ config, pathname }) => {
  const { showLobbyCategory = true, showInhouseJackpot, casinoType } = config;
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const feedName = useGetFeedName(casinoType);

  const path = pathname.replace(/\/+$/g, '');
  const categories = useLobbyCategories(casinoType);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const isAllGames = path === lobbyPageUrl;
  const { login } = useGeneralRoutes();
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();

  const isLobby = useGetIsLobbyPage(casinoType);
  const { pathsAliases } = useOtherSettings();
  const isLobbyDataLoaded =
    useGetIsLobbyDataLoaded(feedName, casinoType) && userInfoLoaded;

  const { collectionFeed: collectionsFeedName } = useCasinoSettings(casinoType);
  const isCollectionsFeedLoaded = useIsFeedLoaded(collectionsFeedName);
  const isCollectionsFeedLoading = collectionsFeedName
    ? !isCollectionsFeedLoaded
    : false;

  const isLoading = !isLobbyDataLoaded || isCollectionsFeedLoading;

  useLoadJackpots({ selectedProvider, selectedCategory });
  useInHouseJackpot(showInhouseJackpot);

  useCheckInHouseJpWinsWithDelay(showInhouseJackpot);
  useShowInHouseJpWinNotificationInLobby(showInhouseJackpot);

  const isLobbyFilteredCasinoGames = !isEmpty(
    useMatchPath([`${lobbyPageUrl}/:category`], {
      isReturnFullMatch: true
    })
  );

  useEffect(() => scrollTo({ timeout: 200 }), []);

  useScrollToLobbyTop({
    casinoType,
    isLobbyFilteredCasinoGames
  });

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

  return (
    <Games config={config} pathname={pathname} isLoading={isLoading}>
      {isLobby ? (
        <Lobby config={config} />
      ) : (
        <FilteredCasinoGames config={config} />
      )}
    </Games>
  );
};

const CasinoGamesRouteWrapper = ({ id }) => {
  const { isDesktop } = useDeviceStore();

  const { config = {} } = useConfig(id);
  const { casinoType } = config;

  const feedName = useGetFeedName(casinoType);

  usePragmaticData({
    casinoType: CASINO_TYPE.CASINO_LIVE,
    lobbyCasinoType: casinoType,
    defaultFeedName: feedName
  });
  useLoadCasinoData({
    feedNames: feedName,
    casinoType,
    limit: LOBBY_GAMES_SECTION_COUNT,
    isRecentDataRequired: false
  });
  useLoadRecentlyPlayed(casinoType, {
    feedName,
    limit: GAMES_LIST_PAGE_SIZE,
    isShowRecentlyPlayedCategoryByDefault: true,
    isRecentDataRequired: !isDesktop
  });
  useGetExcludedWagerGamesIdList();

  const { pathname } = useLocation();

  return <CasinoGames pathname={pathname} config={config} />;
};

export default CasinoGamesRouteWrapper;
