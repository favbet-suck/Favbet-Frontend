import { renderHook } from '@testing-library/react';
import { useCasinoGamesSectionPagination } from '../useCasinoGamesSectionPagination';
import { useGetGamesByFilter } from '../useGetGamesByFilter';
import { useGetIsCustomCategory } from '../useGetIsCustomCategory';
import {
  usePlexCategoryPagination,
  usePlexCustomCategoryPagination,
  usePlexProviderPagination
} from '../usePlexCasinoGamesSectionPagination';
import {
  useOldGamesFilterAndPagination,
  usePlexGamesFilterAndPagination
} from '.';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({})
}));

jest.mock('../useCasinoGamesSectionPagination', () => ({
  useCasinoGamesSectionPagination: jest.fn()
}));

jest.mock('../useGetGamesByFilter', () => ({
  useGetGamesByFilter: jest.fn()
}));

jest.mock('../useGetIsCustomCategory', () => ({
  useGetIsCustomCategory: jest.fn()
}));

jest.mock('../usePlexCasinoGamesSectionPagination', () => ({
  usePlexCategoryPagination: jest.fn(),
  usePlexCustomCategoryPagination: jest.fn(),
  usePlexProviderPagination: jest.fn()
}));

describe('useOldGamesFilterAndPagination', () => {
  it('returns filtered games and pagination data', () => {
    (useGetGamesByFilter as jest.Mock).mockReturnValue({
      filteredGames: [{ id: 'game1' }],
      filteredMultiSectionGames: [],
      isFiltered: true
    });
    (useCasinoGamesSectionPagination as jest.Mock).mockReturnValue({
      page: 1,
      handlePageChange: jest.fn()
    });

    const { result } = renderHook(() =>
      useOldGamesFilterAndPagination({
        casinoType: 'casino',
        category: 'slots',
        provider: 'provider1',
        isPaginationEnabled: true,
        catchAll: false
      })
    );

    expect(result.current.games).toEqual([{ id: 'game1' }]);
    expect(result.current.isFiltered).toBe(true);
    expect(result.current.page).toBe(1);
    expect(result.current.handlePageChange).toBeDefined();
  });
});

describe('usePlexGamesFilterAndPagination', () => {
  it('returns correct pagination and game filtering logic', () => {
    (useGetIsCustomCategory as jest.Mock).mockReturnValue({
      isCustomCategory: false
    });
    (usePlexCategoryPagination as jest.Mock).mockReturnValue({
      page: 1,
      handlePageChange: jest.fn(),
      isAllGamesLoaded: false,
      games: [{ id: 'game2' }],
      isLoading: false,
      isInitialDataLoaded: true,
      filteredMultiSectionGames: []
    });
    (usePlexCustomCategoryPagination as jest.Mock).mockReturnValue({});
    (usePlexProviderPagination as jest.Mock).mockReturnValue({});

    const { result } = renderHook(() =>
      usePlexGamesFilterAndPagination({
        casinoType: 'casino',
        category: 'slots',
        provider: 'provider2',
        pageSize: 20
      })
    );

    expect(result.current.games).toEqual([{ id: 'game2' }]);
    expect(result.current.page).toBe(1);
    expect(result.current.handlePageChange).toBeDefined();
    expect(result.current.isAllGamesLoaded).toBe(false);
    expect(result.current.isFiltered).toBe(true);
  });
});
