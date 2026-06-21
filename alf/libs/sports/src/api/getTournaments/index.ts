import { camelizeKeys } from 'humps';
import { postRPC } from '@namespace/helpers';
import type { RpcResponse } from '@namespace/helpers/src/utils/fetch/types';
import type { GetTournamentsArgs, UnparsedTournament } from '../types';

export const getTournaments = async ({
  lang,
  serviceId = 0,
  sportId,
  tzDiff,
  date,
  timeRange,
  startDate,
  endDate
}: GetTournamentsArgs): Promise<UnparsedTournament[]> => {
  const request = {
    by: {
      lang,
      service_id: serviceId,
      event_count: 'tournament_id',
      sport_id: sportId,
      tz_diff: tzDiff,
      date,
      time_range: timeRange,
      start_dt: startDate,
      end_dt: endDate
    }
  };

  const results = await postRPC<RpcResponse<UnparsedTournament[]>>(
    'frontend/tournament/get',
    request
  ).then(
    ({ result }) =>
      camelizeKeys<UnparsedTournament[]>(result) as UnparsedTournament[]
  );

  return results;
};
