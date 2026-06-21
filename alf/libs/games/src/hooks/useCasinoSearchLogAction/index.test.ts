import { act, renderHook } from '@testing-library/react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useUserStore } from '@namespace/user/src/store';
import { useCasinoSearchLogAction } from '.';

const user = { id: 123 };

jest.mock('@namespace/analytics', () => ({
  logAction: jest.fn(),
  LOG_ACTIONS: {
    CASINO_SEARCH_LAUNCH_FOUND_GAME: 'CASINO_SEARCH_LAUNCH_FOUND_GAME',
    CASINO_SEARCH_LEAVE_SEARCH_PAGE: 'CASINO_SEARCH_LEAVE_SEARCH_PAGE'
  }
}));

describe('useCasinoSearchLogAction', () => {
  beforeEach(() => {
    useUserStore.setState(user);
  });

  it('should not log anything if no filters and searchQuery is too short', () => {
    const searchQuery = 'ab';
    const casinoType = 'casino';
    const numberOfFoundGames = 10;
    const filterState = {
      categories: [],
      providers: []
    };

    const { result } = renderHook(() =>
      useCasinoSearchLogAction(
        searchQuery,
        casinoType,
        numberOfFoundGames,
        filterState
      )
    );

    act(() => {
      result.current.handleGoBackClick();
      result.current.handleLaunchGameClick({
        gameName: 'Test Game',
        isDemo: false,
        launchGameId: '',
        casinoProvider: '',
        gameOrder: ''
      });
    });

    expect(logAction).not.toHaveBeenCalled();
  });

  it('should call logAction for handleLaunchGameClick when searchQuery is long enough', () => {
    const searchQuery = 'Blackjack';
    const casinoType = 'casino' as const;
    const numberOfFoundGames = 5;
    const filterState = {
      categories: [],
      providers: []
    };

    const { result } = renderHook(() =>
      useCasinoSearchLogAction(
        searchQuery,
        casinoType,
        numberOfFoundGames,
        filterState
      )
    );

    act(() => {
      result.current.handleLaunchGameClick({
        gameName: 'Some Blackjack Game',
        isDemo: false,
        launchGameId: '',
        casinoProvider: '',
        gameOrder: ''
      });
    });

    expect(logAction).toHaveBeenCalledTimes(1);
    expect(logAction).toHaveBeenCalledWith(
      LOG_ACTIONS.CASINO_SEARCH_LAUNCH_FOUND_GAME,
      expect.objectContaining({
        userId: user.id,
        searchQuery,
        casinoType,
        selectedGame: 'Some Blackjack Game',
        providersApplied: 0,
        categoriesApplied: 0
      })
    );
  });

  it('should call logAction for handleGoBackClick when at least a provider is selected', () => {
    const searchQuery = '';
    const casinoType = 'casino' as const;
    const numberOfFoundGames = 15;
    const filterState = {
      categories: [],
      providers: ['ProviderA']
    };

    const { result } = renderHook(() =>
      useCasinoSearchLogAction(
        searchQuery,
        casinoType,
        numberOfFoundGames,
        filterState
      )
    );

    act(() => {
      result.current.handleGoBackClick();
    });

    expect(logAction).toHaveBeenCalledTimes(1);
    expect(logAction).toHaveBeenCalledWith(
      LOG_ACTIONS.CASINO_SEARCH_LEAVE_SEARCH_PAGE,
      expect.objectContaining({
        userId: user.id,
        searchQuery: 0,
        casinoType,
        numberOfFoundGames,
        providersApplied: ['ProviderA'],
        categoriesApplied: 0
      })
    );
  });

  it('should pass correct values if filters are applied and searchQuery is also long enough', () => {
    const searchQuery = 'roulette';
    const casinoType = 'casino' as const;
    const numberOfFoundGames = 3;
    const filterState = {
      categories: ['CategoryA'],
      providers: ['ProviderA', 'ProviderB']
    };

    const { result } = renderHook(() =>
      useCasinoSearchLogAction(
        searchQuery,
        casinoType,
        numberOfFoundGames,
        filterState
      )
    );

    act(() => {
      result.current.handleGoBackClick();
      result.current.handleLaunchGameClick({
        gameName: 'Roulette Deluxe',
        isDemo: false,
        launchGameId: '',
        casinoProvider: '',
        gameOrder: ''
      });
    });

    expect(logAction).toHaveBeenCalledTimes(2);
    expect(logAction).toHaveBeenNthCalledWith(
      1,
      LOG_ACTIONS.CASINO_SEARCH_LEAVE_SEARCH_PAGE,
      expect.objectContaining({
        userId: 123,
        searchQuery: 'roulette',
        casinoType: 'casino',
        numberOfFoundGames: 3,
        providersApplied: ['ProviderA', 'ProviderB'],
        categoriesApplied: ['CategoryA']
      })
    );

    expect(logAction).toHaveBeenNthCalledWith(
      2,
      LOG_ACTIONS.CASINO_SEARCH_LAUNCH_FOUND_GAME,
      expect.objectContaining({
        userId: 123,
        searchQuery: 'roulette',
        casinoType: 'casino',
        selectedGame: 'Roulette Deluxe',
        providersApplied: ['ProviderA', 'ProviderB'],
        categoriesApplied: ['CategoryA']
      })
    );
  });
});
