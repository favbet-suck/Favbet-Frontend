import { useMemo } from 'react';

export const useGetCardContentSettings = ({
  isLoggedInUser,
  tournamentUserInfo = {},
  isTournamentStarted,
  isTournamentFinished,
  leaderboard,
  showTakePart,
  showLeaderboardAtLobby,
  actionLink
}) => {
  return useMemo(() => {
    const initialSetting = {
      isDescriptionShown: false,
      isTakePartButtonShown: false,
      isQualificationProgressBarShown: false,
      isTimerShown: false,
      isUserBlockedShown: false,
      isLeaderboardShown: false,
      isPlayButtonShown: false,
      isYouAreInButtonShown: false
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
        isTimerShown: true,
        isPlayButtonShown: Boolean(actionLink)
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
        isPlayButtonShown: Boolean(actionLink) && isTournamentStarted,
        isYouAreInButtonShown: !isTournamentStarted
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
        isTimerShown: true,
        isPlayButtonShown: Boolean(actionLink)
      };
    }

    return initialSetting;
  }, [
    isLoggedInUser,
    isTournamentStarted,
    isTournamentFinished,
    tournamentUserInfo?.blocked,
    tournamentUserInfo?.participant,
    tournamentUserInfo?.qualified,
    showTakePart,
    leaderboard,
    showLeaderboardAtLobby,
    actionLink
  ]);
};
