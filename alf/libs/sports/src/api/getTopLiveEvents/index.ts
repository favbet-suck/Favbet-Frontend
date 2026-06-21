import { Camelized, camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';
import { Event } from '../../store/types/event';

type GetTopLiveEventsParams = {
  language: string;
};

type Response = { events: Event[] };

export const getTopLiveEvents = async ({
  language
}: GetTopLiveEventsParams): Promise<Camelized<Response>> => {
  const body = {
    lang: language,
    tags: ['top_live']
  };

  const response = await post<Response>(
    ENDPOINTS.SPORTS.LINEOUT.TOP_EVENTS_LIVE,
    body
  );

  return camelizeKeys<Response>(response);
};
