import { useEffect } from 'react';
import { useInterval } from '@namespace/helpers';
import {
  socketSend,
  socketSubscribe,
  socketUnsubscribe
} from '@namespace/socket';
import { useIsLoggedIn } from '@namespace/user/src/store';
import {
  getLeaderboard,
  leaderboardSubscribe,
  leaderboardUnsubscribe
} from '../../api';
import { tournamentsLeaderboardsActions } from '../../tournamentsLeaderboardsStore';

const LEADERBOARD_SUBSCRIBE_PING_INTERVAL = 5 * 60 * 1000; // 5 min

const { SET_LEADERBOARD_INFO } = tournamentsLeaderboardsActions;

/*
Leaderboard subscribe logic

guest flow:
1 - GET /leaderboard (initial state)
2 - send socket subscribe
3 - listen for updates

user flow
1 - start POST /subscribe polling each 5 min (initial state)
2 - send socket subscribe
3 - listen for updates
*/

type UseSubscribeToTournamentLeaderboardProps = {
  tournamentId: string | number;
  isTournamentFinished: boolean;
};

export const useSubscribeToTournamentLeaderboard = ({
  tournamentId,
  isTournamentFinished
}: UseSubscribeToTournamentLeaderboardProps): void => {
  const isLoggedIn = useIsLoggedIn();
  const isPollingSubscribeEnabled =
    tournamentId && isLoggedIn && !isTournamentFinished;

  useEffect(() => {
    (async () => {
      try {
        if (!tournamentId) {
          return;
        }

        const initialLeaderboardInfo = isLoggedIn
          ? await leaderboardSubscribe(tournamentId)
          : await getLeaderboard(tournamentId);

        SET_LEADERBOARD_INFO(initialLeaderboardInfo.data, tournamentId);

        if (!isTournamentFinished) {
          socketSubscribe({
            name: 'tournament_leaderboards',
            types: ['tournament_leaderboards'],
            // @ts-expect-error: TODO: remove after socket type
            callback: ({ data }) => {
              SET_LEADERBOARD_INFO(data, data?.tournamentId);
            }
          });

          await socketSend({
            cmd: 'subscribe_tournament_leaderboards_updates',
            data: { tournament_id: Number(tournamentId) }
          });
        }
      } catch (e) {
        console.warn(e);
      }
    })();

    return () => {
      if (isLoggedIn) {
        leaderboardUnsubscribe(tournamentId);
      }
      if (!isTournamentFinished) {
        socketUnsubscribe('tournament_leaderboards');
        socketSend({
          cmd: 'unsubscribe_tournament_leaderboards_updates',
          data: { tournament_id: Number(tournamentId) }
        });
      }
    };
  }, [SET_LEADERBOARD_INFO, tournamentId, isLoggedIn, isTournamentFinished]);

  useInterval(
    () => leaderboardSubscribe(tournamentId),
    isPollingSubscribeEnabled ? LEADERBOARD_SUBSCRIBE_PING_INTERVAL : null
  );
};
