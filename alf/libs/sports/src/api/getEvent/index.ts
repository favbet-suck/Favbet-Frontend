import { Camelized, camelizeKeys } from 'humps';
import { postRPC } from '@namespace/helpers';
import { RpcResponse } from '@namespace/helpers/src/utils/fetch/types';
import type { Event, EventId, ServiceId } from '../../store/types';

type Response = RpcResponse<Event[]>;

type GetEventParams = {
  lang: string;
  eventId: EventId;
  serviceId: ServiceId;
};

export const getEvent = async ({
  lang,
  eventId,
  serviceId
}: GetEventParams): Promise<Camelized<Response>> => {
  const request = {
    by: {
      lang,
      head_markets: false,
      event_id: eventId,
      service_id: serviceId
    }
  };

  const response = await postRPC<Response>('frontend/event/get', request);

  return camelizeKeys<Response>(response);
};
