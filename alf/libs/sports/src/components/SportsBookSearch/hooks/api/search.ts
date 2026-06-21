import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';
import type { Event, ServiceId } from '../../../../store/types';
import { TYPES } from '../../constants';

export type SearchApiResponse = {
  events: { serviceId: ServiceId; events: Event[] }[];
};

export const searchApi = (
  query: string,
  serviceIds: (typeof TYPES)[keyof typeof TYPES],
  lang: string
) =>
  post<SearchApiResponse>(ENDPOINTS.SPORTS.LINEOUT.SEARCH, {
    query,
    service_id: serviceIds,
    lang
  }).then((res) => camelizeKeys<SearchApiResponse>(res) as SearchApiResponse);
