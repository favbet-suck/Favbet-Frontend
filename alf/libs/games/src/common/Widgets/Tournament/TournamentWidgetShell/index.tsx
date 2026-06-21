import type { PropsWithChildren } from 'react';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useHistory } from '@namespace/router';
import { TournamentWidgetDataPrepared } from '../useTournamentWidgetData';

type ClassNames = {
  wrapper?: string;
  bg?: string;
};

type Props = PropsWithChildren<{
  classNames?: ClassNames;
  tournamentData: TournamentWidgetDataPrepared;
}>;

export const TournamentWidgetShell = ({
  classNames = {},
  tournamentData,
  children
}: Props) => {
  const { wrapper = '', bg = '' } = classNames;
  const logAmplitude = useLogAmplitude();

  const {
    promoLink,
    tournamentId,
    isTournamentFinished,
    isBonusHunter,
    isAddictedUser,
    isUserBlockedShown,
    promoId
  } = tournamentData;

  const { push } = useHistory();

  const onCardClick = () => {
    logAmplitude({
      actionName: LOG_ACTIONS.PROMOS_TOURNAMENT_PAGE_OPEN,
      attributes: {
        section_name: 'casino',
        tournament_id: tournamentId ?? '',
        tournament_name: promoId ?? ''
      }
    });

    if (promoLink) {
      push(promoLink);
    }
  };

  if (
    !tournamentId ||
    isTournamentFinished ||
    isBonusHunter ||
    isAddictedUser ||
    isUserBlockedShown
  ) {
    return null;
  }

  return (
    <Box className={wrapper}>
      <Box className={bg} onClick={onCardClick} />
      {children}
    </Box>
  );
};
