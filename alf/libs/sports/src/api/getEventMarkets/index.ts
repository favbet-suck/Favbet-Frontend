import { Camelized, camelizeKeys } from 'humps';
import { postRPC } from '@namespace/helpers';
import { RpcResponse } from '@namespace/helpers/src/utils/fetch/types';
import { MODE } from '../../constants';
import { EventId, ServiceId } from '../../store/types';
import { Market } from '../../store/types/market';

type Response = RpcResponse<Market[]>;

type GetEventMarketsParams = {
  lang: string;
  serviceId: ServiceId;
  eventId: EventId;
};

export const getEventMarkets = async ({
  lang,
  serviceId = MODE.PRE_MATCH,
  eventId
}: GetEventMarketsParams): Promise<Camelized<Response>> => {
  const request = {
    by: {
      lang,
      service_id: serviceId,
      event_id: eventId
    }
  };

  const response = await postRPC<Response>('frontend/market/get', request);

  return camelizeKeys<Response>(response);
};
