import { useMemo } from 'react';
import { UseGetCardContentSettingsProps } from '../../store/types';

export const useGetCardContentSettings = ({
  isLoggedIn,
  tournamentUserInfo,
  isTournamentStarted,
  isTournamentFinished,
  showTakePart
}: UseGetCardContentSettingsProps) => {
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
      (tournamentUserInfo?.qualified || !isTournamentStarted)
    ) {
      return {
        ...initialSetting,
        isDescriptionShown: true,
        isTimerShown: true
      };
    }

    if (
      tournamentUserInfo?.participant &&
      !tournamentUserInfo?.qualified &&
      isTournamentStarted
    ) {
      return {
        ...initialSetting,
        isQualificationProgressBarShown: true,
        isTimerShown: true
      };
    }

    return initialSetting;
  }, [
    isLoggedIn,
    isTournamentStarted,
    isTournamentFinished,
    tournamentUserInfo?.blocked,
    tournamentUserInfo?.participant,
    tournamentUserInfo?.qualified
  ]);
};
