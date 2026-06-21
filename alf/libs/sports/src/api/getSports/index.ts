import { camelizeKeys } from 'humps';
import { postRPC } from '@namespace/helpers';
import type { RpcResponse } from '@namespace/helpers/src/utils/fetch/types';
import type { Lang, Sport } from '../../store/types';

type Response = RpcResponse<Sport[]>;

export type GetSportsParams = {
  lang: Lang;
  serviceId: number;
  tzDiff?: number;
  date?: string;
  timeRange?: string;
  startDate?: string;
  endDate?: string;
};

export const getSports = async ({
  lang,
  serviceId = 0,
  tzDiff,
  date,
  timeRange,
  startDate,
  endDate
}: GetSportsParams) => {
  const request = {
    by: {
      lang,
      service_id: serviceId,
      in_play: true,
      event_count: 'sport_id',
      tz_diff: tzDiff,
      date,
      time_range: timeRange,
      start_dt: startDate,
      end_dt: endDate
    }
  };

  const response = await postRPC<Response>('frontend/sport/get', request);

  return camelizeKeys<Response['result']>(response.result) as Sport[];
};
