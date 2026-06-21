import { useMemo } from 'react';

export type Leaderboard = {
  place: number;
  points: number;
  userId: number;
};

interface QualificationProgress {
  bets: number | null;
  qualificationBets: number | null;
  potentialPoints: number | null;
}

interface TournamentUserInfo {
  participant: boolean;
  qualified: boolean;
  qualificationProgress?: QualificationProgress;
  blocked: boolean;
}

interface GetCardContentSettingsProps {
  isLoggedIn: boolean;
  tournamentUserInfo?: TournamentUserInfo;
  isTournamentStarted: boolean;
  isTournamentFinished: boolean;
  leaderboard: Leaderboard[] | null;
  showTakePart: boolean;
  showLeaderboardAtLobby: boolean;
  widgetLeaderboardConfig?: boolean;
}

export const useGetCardContentSettings = ({
  isLoggedIn,
  tournamentUserInfo,
  isTournamentStarted,
  isTournamentFinished,
  leaderboard,
  showTakePart,
  showLeaderboardAtLobby,
  widgetLeaderboardConfig
}: GetCardContentSettingsProps) => {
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

    if (!isLoggedIn || (isLoggedIn && !tournamentUserInfo?.participant)) {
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
      leaderboard?.length &&
      showLeaderboardAtLobby &&
      isTournamentStarted &&
      widgetLeaderboardConfig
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
    isLoggedIn,
    leaderboard,
    showLeaderboardAtLobby,
    isTournamentStarted,
    showTakePart,
    isTournamentFinished
  ]);
};
