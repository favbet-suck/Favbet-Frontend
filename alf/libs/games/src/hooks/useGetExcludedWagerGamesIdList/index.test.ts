import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { USER_ROLES } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import {
  gamesStoreActions,
  useExcludedActiveBonusGamesList
} from '../../store';
import { useGetExcludedWagerGamesIdList } from '.';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('../../store', () => ({
  useExcludedActiveBonusGamesList: jest.fn(),
  gamesStoreActions: { FETCH_WAGER_EXCLUDED_GAME_LIST: jest.fn() }
}));

describe('useGetExcludedWagerGamesIdList', () => {
  beforeEach(() => {
    useUserStore.setState({ role: USER_ROLES.USER });
  });

  it('should call FETCH_WAGER_EXCLUDED_GAME_LIST when user is logged in, request not made, and feature enabled', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      isGamesWagerInfoEnabled: true
    });
    (useExcludedActiveBonusGamesList as jest.Mock).mockReturnValue({
      isAlreadyBeenRequested: false
    });

    renderHook(() => useGetExcludedWagerGamesIdList());

    expect(
      gamesStoreActions.FETCH_WAGER_EXCLUDED_GAME_LIST
    ).toHaveBeenCalledTimes(1);
  });

  it('should NOT call FETCH_WAGER_EXCLUDED_GAME_LIST if user is not logged in', () => {
    useUserStore.setState({ role: USER_ROLES.GUEST });
    (useOtherSettings as jest.Mock).mockReturnValue({
      isGamesWagerInfoEnabled: true
    });
    (useExcludedActiveBonusGamesList as jest.Mock).mockReturnValue({
      isAlreadyBeenRequested: false
    });

    renderHook(() => useGetExcludedWagerGamesIdList());

    expect(
      gamesStoreActions.FETCH_WAGER_EXCLUDED_GAME_LIST
    ).not.toHaveBeenCalled();
  });

  it('should NOT call FETCH_WAGER_EXCLUDED_GAME_LIST if request was already made', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      isGamesWagerInfoEnabled: true
    });
    (useExcludedActiveBonusGamesList as jest.Mock).mockReturnValue({
      isAlreadyBeenRequested: true
    });

    renderHook(() => useGetExcludedWagerGamesIdList());

    expect(
      gamesStoreActions.FETCH_WAGER_EXCLUDED_GAME_LIST
    ).not.toHaveBeenCalled();
  });

  it('should NOT call FETCH_WAGER_EXCLUDED_GAME_LIST if feature flag is disabled', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      isGamesWagerInfoEnabled: false
    });
    (useExcludedActiveBonusGamesList as jest.Mock).mockReturnValue({
      isAlreadyBeenRequested: false
    });

    renderHook(() => useGetExcludedWagerGamesIdList());

    expect(
      gamesStoreActions.FETCH_WAGER_EXCLUDED_GAME_LIST
    ).not.toHaveBeenCalled();
  });

  it('should NOT call FETCH_WAGER_EXCLUDED_GAME_LIST if all conditions fail', () => {
    useUserStore.setState({ role: USER_ROLES.GUEST });
    (useOtherSettings as jest.Mock).mockReturnValue({
      isGamesWagerInfoEnabled: false
    });
    (useExcludedActiveBonusGamesList as jest.Mock).mockReturnValue({
      isAlreadyBeenRequested: true
    });

    renderHook(() => useGetExcludedWagerGamesIdList());

    expect(
      gamesStoreActions.FETCH_WAGER_EXCLUDED_GAME_LIST
    ).not.toHaveBeenCalled();
  });
});
