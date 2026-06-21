import { type FC, type MouseEventHandler, useCallback, useState } from 'react';
import { Button } from '@alf/uikit';
import { ActionTypes } from '@alf/uikit/src/components/Button/types';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { getCountryIdFromCookie } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useDynamicAuthRouterReplacer, useHistory } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { joinTournament } from '../../api';
import { DEFAULT_ACTIVE_TAG } from '../../constants';
import { promotionsActions } from '../../store';
import { tournamentsLeaderboardsActions } from '../../tournamentsLeaderboardsStore';

const { FETCH_TOURNAMENTS_SERVICE_INFO } = promotionsActions;
const { GET_LEADERBOARD_INFO } = tournamentsLeaderboardsActions;

const countryId = getCountryIdFromCookie();

type TournamentTakePartButtonProps = {
  loginRedirectTo: string;
  tournamentId: number | string;
  promoId?: number | string;
  className?: string;
  isUpdateLeaderboard?: boolean;
  size?: 'm' | 's' | 'l' | 'xl';
  onClick?: () => void;
  activeTag?: string;
  buttonColor?: ActionTypes;
  sectionName?: string;
  onSuccess?: () => void;
};

type TournamentError = Error & {
  errorCode?: string;
};

export const TournamentTakePartButton: FC<TournamentTakePartButtonProps> = ({
  loginRedirectTo,
  tournamentId,
  promoId,
  className,
  isUpdateLeaderboard = false,
  size = 'm',
  onClick = () => {},
  onSuccess = () => {},
  activeTag,
  buttonColor = 'color1',
  sectionName = 'tournaments',
  ...btnProps
}) => {
  const adjustDynamicAuthRoute = useDynamicAuthRouterReplacer();
  const { push } = useHistory();
  const { t } = useI18n();
  const { login, promotions } = useGeneralRoutes();
  const redirectLink =
    loginRedirectTo || `${promotions}/tournaments/${DEFAULT_ACTIVE_TAG}`;
  const promoLoginLink = `${adjustDynamicAuthRoute(login)}?${REDIRECT_PARAM}${redirectLink}`;
  const isLoggedIn = useIsLoggedIn();

  const { errorNotification } = useNotifications();
  const logAmplitude = useLogAmplitude();

  const [isJoinTournamentInProcess, setIsJoinTournamentInProcess] =
    useState(false);

  const handleTakePartClick: MouseEventHandler = useCallback(
    async (event) => {
      try {
        event?.preventDefault();
        event?.stopPropagation();

        logAmplitude({
          actionName: LOG_ACTIONS.PROMOS_TOURNAMENT_TAKE_PART,
          attributes: {
            tournament_id: tournamentId,
            ...(promoId && { tournament_name: promoId }),
            section_name: sectionName,
            ...(sectionName !== 'casino' && {
              category_name: activeTag || 'tournament_page'
            })
          }
        });

        if (!isLoggedIn) {
          push(promoLoginLink);

          return;
        }

        setIsJoinTournamentInProcess(true);

        logAction(LOG_ACTIONS.TOURNAMENT_CLICK, {
          location: countryId,
          tournamentId: promoId
        });

        onClick();

        const joinResponse = await joinTournament(tournamentId);

        if (joinResponse?.status !== 'success') {
          throw new Error(joinResponse?.errorCode);
        }

        if (isUpdateLeaderboard) {
          await GET_LEADERBOARD_INFO(tournamentId);
        }

        await FETCH_TOURNAMENTS_SERVICE_INFO([Number(tournamentId)]);

        onSuccess();

        setIsJoinTournamentInProcess(false);
      } catch (e) {
        console.error(e);
        setIsJoinTournamentInProcess(false);

        const error = e as TournamentError;
        const errorCode = error?.errorCode || 'default';

        errorNotification(t(`web.tournaments.error.${errorCode}`));
      }
    },
    [
      isLoggedIn,
      tournamentId,
      promoId,
      isUpdateLeaderboard,
      push,
      promoLoginLink,
      GET_LEADERBOARD_INFO,
      errorNotification,
      t
    ]
  );

  return (
    <Button
      className={className}
      intent="primary"
      size={size}
      actionType={buttonColor}
      fullWidth={true}
      onClick={handleTakePartClick}
      processing={isJoinTournamentInProcess}
      data-role="tournaments-item-take-part-btn"
      {...btnProps}
    >
      {t('web.tournaments.lobby.takepart')}
    </Button>
  );
};
