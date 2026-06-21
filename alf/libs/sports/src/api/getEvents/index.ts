import { camelizeKeys } from 'humps';
import { postRPC } from '@namespace/helpers';
import type { RpcResponse } from '@namespace/helpers/src/utils/fetch/types';
import type {
  ApiEvent,
  CategoryId,
  EventId,
  ServiceId,
  SportId,
  TournamentId
} from '../../store/types';

type Response = RpcResponse<ApiEvent[]>;

type QueryParams = {
  by: {
    lang: string;
    sport_id?: SportId;
    head_markets: boolean;
    service_id: ServiceId;
    tz_diff?: number;
    date?: string;
    time_range?: string;
    start_dt?: string;
    end_dt?: string;
    bet_type?: string;
    margin_group_id?: number;
    limit?: number;
    offset?: number;
    tournament_id?: {
      $in: TournamentId[];
    };
    category_id?: {
      $in: CategoryId[];
    };
    event_id?: {
      $in: EventId[];
    };
  };
};

export type GetEventsParams = {
  lang: string;
  sportId?: SportId;
  serviceId?: ServiceId;
  tournamentsIds?: TournamentId[];
  eventIds?: EventId[];
  tzDiff?: number;
  date?: string;
  timeRange?: string;
  startDate?: string;
  endDate?: string;
  betType?: string;
  limit?: number;
  offset?: number;
  marginGroupId?: number;
  headMarkets?: boolean;
  categoryIds?: CategoryId[];
};

export const getEvents = async ({
  lang,
  sportId,
  serviceId = 0,
  tournamentsIds = [],
  eventIds = [],
  tzDiff,
  date,
  timeRange,
  startDate,
  endDate,
  betType,
  limit,
  offset,
  marginGroupId,
  headMarkets = true,
  categoryIds = []
}: GetEventsParams): Promise<Response> => {
  const request: QueryParams = {
    by: {
      lang,
      sport_id: sportId,
      head_markets: headMarkets,
      service_id: serviceId,
      tz_diff: tzDiff,
      date,
      time_range: timeRange,
      start_dt: startDate,
      end_dt: endDate,
      bet_type: betType,
      margin_group_id: marginGroupId
    }
  };

  if (tournamentsIds.length) {
    request.by = {
      ...request.by,
      tournament_id: {
        $in: tournamentsIds
      }
    };
  }

  if (categoryIds.length) {
    request.by = {
      ...request.by,
      category_id: {
        $in: categoryIds
      }
    };
  }

  if (!serviceId && !categoryIds.length && !tournamentsIds.length) {
    request.by = {
      ...request.by,
      limit,
      offset
    };
  }

  if (eventIds.length) {
    request.by = {
      ...request.by,
      event_id: {
        $in: eventIds
      }
    };
  }

  const response = await postRPC<Response>('frontend/event/get', request);

  return camelizeKeys<Response>(response) as Response;
};
