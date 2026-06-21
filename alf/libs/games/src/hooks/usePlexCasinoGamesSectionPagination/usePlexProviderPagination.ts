import { useEffect, useState } from 'react';
import { GAMES_LIST_PAGE_SIZE } from '../../constants';
import { useGamesFeed } from '../../store/selectors';
import { CasinoTypeUnion } from '../../types';
import { getGames } from '../../utils';
import { useOnLangPlatformChange } from './hooks/useOnLangPlatformChange';
import {
  useAdjustPaginationGamesToCurrentPageNumber,
  useGetPlexPaginationCommonData,
  usePlexPaginationHandlePageChange,
  usePlexPaginationLoadGames,
  usePlexPaginationResetPage,
  usePlexPaginationSetInitialData
} from './paginationHelperHooks';

interface PlexProviderPaginationProps {
  casinoType: CasinoTypeUnion;
  provider: string;
  pageSize?: number;
  isCollections: boolean;
  isJackpotCategory: boolean;
  isURLPagination: boolean;
}

export const usePlexProviderPagination = ({
  casinoType,
  provider,
  pageSize = GAMES_LIST_PAGE_SIZE,
  isCollections,
  isJackpotCategory,
  isURLPagination
}: PlexProviderPaginationProps) => {
  const isNotProviderPagination = isCollections || isJackpotCategory;

  // getting common data from contexts
  const {
    gamesData,
    feedName,
    plexPagination,
    userInfoLoaded,
    formattedPage,
    setPage
  } = useGetPlexPaginationCommonData({ casinoType, isURLPagination });

  const casinoLobby = useGamesFeed(feedName);

  const { isCategoriesLoaded, isProvidersLoaded } = casinoLobby;
  const isFeedDataLoaded =
    isCategoriesLoaded && isProvidersLoaded && userInfoLoaded;

  const [isInitialDataLoaded, setIsInitialDataLoaded] = useState(false);
  const totalGamesToLoad = casinoLobby.providersTotalGames?.[provider] ?? 0;
  const providerGames =
    plexPagination.provider?.id === provider &&
    plexPagination.provider?.casinoType === casinoType
      ? plexPagination.provider?.gamesIds || []
      : undefined;

  // getting loadGames function
  const {
    loadGames: loadProviderGames,
    isLoading,
    setIsLoading
  } = usePlexPaginationLoadGames({
    entity: 'provider',
    entityId: provider,
    paginationGamesIds: plexPagination.provider?.gamesIds,
    feedName,
    casinoType
  });

  // Reset isInitialDataLoaded state after change language or platform
  useOnLangPlatformChange(() => setIsInitialDataLoaded(false));

  // reset state on provider change
  useEffect(() => {
    if (!provider || isNotProviderPagination) {
      return;
    }

    if (plexPagination.provider?.id !== provider) {
      setIsInitialDataLoaded(false);
      setIsLoading(false);
    }
  }, [provider]);

  // redirect to first page if no pagination data for provider & page > 5
  usePlexPaginationResetPage({
    isNotAllowedToReset:
      !provider || isNotProviderPagination || !isURLPagination,
    pageSize,
    games: providerGames
  });

  const isNotAllowedToSetInitialData =
    !isFeedDataLoaded ||
    isLoading ||
    isInitialDataLoaded ||
    !provider ||
    isNotProviderPagination;

  // set initial value
  usePlexPaginationSetInitialData({
    isNotAllowedToSetInitialData,
    pageSize,
    gamesFromLobby: casinoLobby?.providersGames?.[provider],
    paginationGames: providerGames,
    formattedPage,
    entity: 'provider',
    entityId: provider,
    setIsInitialDataLoaded,
    loadGames: loadProviderGames,
    casinoType
  });

  useAdjustPaginationGamesToCurrentPageNumber({
    paginationGames: providerGames,
    formattedPage,
    pageSize,
    entity: 'provider',
    entityId: provider,
    casinoType,
    adjustIsEnabled: Boolean(
      provider &&
        !isNotProviderPagination &&
        plexPagination.provider?.id === provider &&
        plexPagination.provider?.casinoType === casinoType
    )
  });

  const handlePageChange = usePlexPaginationHandlePageChange({
    loadGames: loadProviderGames,
    pageSize,
    isURLPagination,
    setPage
  });

  return {
    page: formattedPage,
    handlePageChange,
    games: providerGames ? getGames(providerGames, gamesData) : providerGames,
    isAllGamesLoaded: providerGames
      ? providerGames?.length >= totalGamesToLoad
      : false,
    isLoading,
    isInitialDataLoaded
  };
};
