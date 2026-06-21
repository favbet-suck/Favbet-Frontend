import { useMemo } from 'react';

type CardContentSettingsProps = {
  isLoggedInUser: boolean;
  tournamentUserInfo: {
    blocked: boolean;
    participant: boolean;
    qualified: boolean;
  };
  isTournamentStarted: boolean;
  isTournamentFinished: boolean;
  leaderboard: boolean;
  showTakePart: boolean;
  showLeaderboardAtLobby: boolean;
};

export const useGetCardContentSettings = ({
  isLoggedInUser,
  tournamentUserInfo,
  isTournamentStarted,
  isTournamentFinished,
  leaderboard,
  showTakePart,
  showLeaderboardAtLobby
}: CardContentSettingsProps) => {
  return useMemo(() => {
    const initialSetting = {
      isDescriptionShown: false,
      isTakePartButtonShown: false,
      isQualificationProgressBarShown: false,
      isTimerShown: false,
      isUserBlockedShown: false,
      isLeaderboardShown: false,
      isUpcomingTournament: false
    };

    if (tournamentUserInfo?.blocked) {
      return {
        ...initialSetting,
        isDescriptionShown: true,
        isUserBlockedShown: true
      };
    }

    if (
      !isLoggedInUser ||
      (isLoggedInUser && !tournamentUserInfo?.participant)
    ) {
      return {
        ...initialSetting,
        isDescriptionShown: true,
        isTakePartButtonShown: showTakePart && !isTournamentFinished,
        isTimerShown: true
      };
    }

    if (
      tournamentUserInfo?.participant &&
      tournamentUserInfo?.qualified &&
      leaderboard &&
      showLeaderboardAtLobby
    ) {
      return {
        ...initialSetting,
        isLeaderboardShown: true,
        isTimerShown: true
      };
    }

    if (
      tournamentUserInfo?.participant &&
      (tournamentUserInfo?.qualified || !isTournamentStarted)
    ) {
      return {
        ...initialSetting,
        isDescriptionShown: true,
        isTimerShown: true,
        isUpcomingTournament: true
      };
    }

    if (
      tournamentUserInfo?.participant &&
      !tournamentUserInfo?.qualified &&
      isTournamentStarted
    ) {
      return {
        ...initialSetting,
        isQualificationProgressBarShown: showLeaderboardAtLobby,
        isDescriptionShown: true,
        isTimerShown: true
      };
    }

    return initialSetting;
  }, [
    tournamentUserInfo?.blocked,
    tournamentUserInfo?.participant,
    tournamentUserInfo?.qualified,
    isLoggedInUser,
    leaderboard,
    showLeaderboardAtLobby,
    isTournamentStarted,
    showTakePart,
    isTournamentFinished
  ]);
};
