import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  IS_USE_PLEX_API,
  JACKPOT_CATEGORY_PAGINATION_DEFAULT,
  WIDGET_TYPES
} from '../../constants';
import {
  CasinoTypeUnion,
  FilteredMultiSectionGames,
  INormalizedGame
} from '../../types';
import { useCasinoGamesSectionPagination } from '../useCasinoGamesSectionPagination';
import { useGetGamesByFilter } from '../useGetGamesByFilter';
import { useGetIsCustomCategory } from '../useGetIsCustomCategory';
import {
  usePlexCategoryPagination,
  usePlexCustomCategoryPagination,
  usePlexProviderPagination
} from '../usePlexCasinoGamesSectionPagination';

interface UseOldGamesFilterAndPaginationParams {
  category: string;
  provider: string;
  casinoType: CasinoTypeUnion;
  // make isPaginationEnabled catchAll optional until oldGamesFilterAndPagination gone
  isPaginationEnabled?: boolean;
  catchAll?: boolean;
}

type PaginationReturnType = {
  games: INormalizedGame[];
  isFiltered: boolean;
  page: number;
  filteredMultiSectionGames: FilteredMultiSectionGames[];
  handlePageChange: (newPage: number) => Promise<void>;
  isAllGamesLoaded: boolean;
  isLoading: boolean;
};

type UseOldGamesFilterAndPagination = (
  params: UseOldGamesFilterAndPaginationParams
) => PaginationReturnType;

export const useOldGamesFilterAndPagination: UseOldGamesFilterAndPagination = ({
  category,
  provider,
  casinoType,
  isPaginationEnabled = false,
  catchAll
}) => {
  const { filteredGames, filteredMultiSectionGames, isFiltered } =
    useGetGamesByFilter({
      selectedCategory: category,
      selectedProvider: provider,
      casinoType,
      catchAll: !!catchAll
    });
  const { page, handlePageChange } =
    useCasinoGamesSectionPagination(isPaginationEnabled);

  return {
    games: filteredGames,
    isFiltered,
    page: page || 1,
    handlePageChange,
    filteredMultiSectionGames,
    isAllGamesLoaded: true,
    isLoading: false
  };
};

interface UsePlexGamesFilterAndPaginationParams {
  casinoType: CasinoTypeUnion;
  provider: string;
  category: string;
  // make pageSize until oldGamesFilterAndPagination gone
  pageSize?: number;
  // for partners without pagination in url
  isURLPagination?: boolean;
}

type UsePlexGamesFilterAndPagination = (
  params: UsePlexGamesFilterAndPaginationParams
) => PaginationReturnType;

interface PaginationData {
  page: number;
  handlePageChange: (newPage: number) => Promise<void>;
  isAllGamesLoaded: boolean;
  games?: INormalizedGame[];
  isLoading: boolean;
  isInitialDataLoaded?: string | boolean;
  filteredMultiSectionGames?: FilteredMultiSectionGames[];
}

export const usePlexGamesFilterAndPagination: UsePlexGamesFilterAndPagination =
  ({ casinoType, provider, category, pageSize, isURLPagination = true }) => {
    const { isCustomCategory } = useGetIsCustomCategory(category);
    const { jackpotsWidgetConfig } = useOtherSettings();
    const { jackpotCategoryPagination = JACKPOT_CATEGORY_PAGINATION_DEFAULT } =
      jackpotsWidgetConfig ?? {};
    // TODO: refactor,on FilterGames lvl to avoid such ternary.
    // each case (custom category / category / provider) should have a wrapper
    // like ProviderSection. and this logic should be on wrapper lvl
    const customCategoryPagination = usePlexCustomCategoryPagination({
      casinoType,
      category,
      pageSize,
      isURLPagination
    });
    const categoryPagination = usePlexCategoryPagination({
      casinoType,
      category,
      pageSize,
      isCollections: provider === WIDGET_TYPES.COLLECTIONS,
      isJackpotCategory: provider === jackpotCategoryPagination,
      isURLPagination
    });
    const providerPagination = usePlexProviderPagination({
      casinoType,
      provider,
      pageSize,
      isCollections: provider === WIDGET_TYPES.COLLECTIONS,
      isJackpotCategory: provider === jackpotCategoryPagination,
      isURLPagination
    });

    const paginationData = useMemo<PaginationData>(() => {
      if (category) {
        return isCustomCategory ? customCategoryPagination : categoryPagination;
      }
      return providerPagination;
    }, [
      category,
      isCustomCategory,
      customCategoryPagination,
      categoryPagination,
      providerPagination
    ]);

    const {
      page,
      handlePageChange,
      isAllGamesLoaded,
      games,
      filteredMultiSectionGames,
      isLoading,
      isInitialDataLoaded
    } = paginationData;

    const isFiltered = Boolean(
      (isInitialDataLoaded && (games || filteredMultiSectionGames)) ||
        isAllGamesLoaded
    );

    return {
      games: games || [],
      isFiltered,
      page,
      filteredMultiSectionGames: filteredMultiSectionGames || [],
      handlePageChange,
      isAllGamesLoaded,
      isLoading
    };
  };

export const useGamesFilterAndPagination = IS_USE_PLEX_API
  ? usePlexGamesFilterAndPagination
  : useOldGamesFilterAndPagination;
