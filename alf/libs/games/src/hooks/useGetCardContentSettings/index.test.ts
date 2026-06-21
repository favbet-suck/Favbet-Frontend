import { renderHook } from '@testing-library/react';
import { useGetCardContentSettings } from './index';

describe('useGetCardContentSettings', () => {
  const baseProps = {
    isLoggedIn: true,
    tournamentUserInfo: {
      participant: false,
      qualified: false,
      blocked: false
    },
    isTournamentStarted: false,
    isTournamentFinished: false,
    leaderboard: [],
    showTakePart: true,
    showLeaderboardAtLobby: true
  };

  it('should show blocked user state', () => {
    const { result } = renderHook(() =>
      useGetCardContentSettings({
        ...baseProps,
        tournamentUserInfo: {
          ...baseProps.tournamentUserInfo,
          blocked: true
        }
      })
    );

    expect(result.current).toEqual(
      expect.objectContaining({
        isDescriptionShown: true,
        isUserBlockedShown: true
      })
    );
  });

  it('should show take part button for non-participant logged-in user', () => {
    const { result } = renderHook(() => useGetCardContentSettings(baseProps));

    expect(result.current).toEqual(
      expect.objectContaining({
        isDescriptionShown: true,
        isTakePartButtonShown: true,
        isTimerShown: true
      })
    );
  });

  it('should show leaderboard for qualified participant', () => {
    const { result } = renderHook(() =>
      useGetCardContentSettings({
        ...baseProps,
        tournamentUserInfo: {
          participant: true,
          qualified: true,
          blocked: false
        },
        isTournamentStarted: true,
        leaderboard: [{ place: 1, points: 100, userId: 1 }],
        widgetLeaderboardConfig: true
      })
    );

    expect(result.current).toEqual(
      expect.objectContaining({
        isLeaderboardShown: true,
        isTimerShown: true
      })
    );
  });

  it('should show upcoming tournament for qualified participant before start', () => {
    const { result } = renderHook(() =>
      useGetCardContentSettings({
        ...baseProps,
        tournamentUserInfo: {
          participant: true,
          qualified: true,
          blocked: false
        },
        isTournamentStarted: false
      })
    );

    expect(result.current).toEqual(
      expect.objectContaining({
        isDescriptionShown: true,
        isTimerShown: true,
        isUpcomingTournament: true
      })
    );
  });

  it('should show qualification progress bar for non-qualified participant after start', () => {
    const { result } = renderHook(() =>
      useGetCardContentSettings({
        ...baseProps,
        tournamentUserInfo: {
          participant: true,
          qualified: false,
          blocked: false
        },
        isTournamentStarted: true
      })
    );

    expect(result.current).toEqual(
      expect.objectContaining({
        isQualificationProgressBarShown: true,
        isDescriptionShown: true,
        isTimerShown: true
      })
    );
  });

  it('should show take part button for non-logged-in user', () => {
    const { result } = renderHook(() =>
      useGetCardContentSettings({
        ...baseProps,
        isLoggedIn: false
      })
    );

    expect(result.current).toEqual(
      expect.objectContaining({
        isDescriptionShown: true,
        isTakePartButtonShown: true,
        isTimerShown: true
      })
    );
  });

  it('should show upcoming tournament for qualified participant after start without leaderboard', () => {
    const { result } = renderHook(() =>
      useGetCardContentSettings({
        ...baseProps,
        tournamentUserInfo: {
          participant: true,
          qualified: true,
          blocked: false
        },
        isTournamentStarted: true,
        leaderboard: [],
        showLeaderboardAtLobby: false
      })
    );

    expect(result.current).toEqual(
      expect.objectContaining({
        isDescriptionShown: true,
        isTimerShown: true,
        isUpcomingTournament: true
      })
    );
  });

  it('should show upcoming tournament for non-qualified participant before start', () => {
    const { result } = renderHook(() =>
      useGetCardContentSettings({
        ...baseProps,
        tournamentUserInfo: {
          participant: true,
          qualified: false,
          blocked: false
        },
        isTournamentStarted: false
      })
    );

    expect(result.current).toEqual(
      expect.objectContaining({
        isDescriptionShown: true,
        isTimerShown: true,
        isUpcomingTournament: true
      })
    );
  });
});
