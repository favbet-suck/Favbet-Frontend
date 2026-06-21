import { Camelized, camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';
import type {
  ApiTeaserEvent,
  EventId,
  MarketId,
  MarketTemplateId,
  ResultTypeId
} from '../../store/types';

type GetTeaserEventsParams = {
  lang: string;
  events: {
    eventId: EventId;
    marketId: MarketId;
    marketTemplateId: MarketTemplateId;
    resultTypeId: ResultTypeId;
    availableInLive: boolean;
  }[];
};

type Response = {
  teasers: ApiTeaserEvent[];
};

export const getTeaserEvents = async ({
  lang,
  events = []
}: GetTeaserEventsParams): Promise<Camelized<Response>> => {
  const request = {
    lang,
    events: events.map(
      ({
        eventId,
        marketId,
        marketTemplateId,
        resultTypeId,
        availableInLive
      }) => ({
        event_id: eventId,
        market_id: marketId,
        market_template_id: marketTemplateId,
        result_type_id: resultTypeId,
        is_available_in_live: availableInLive
      })
    )
  };

  const response = await post<Response>(
    ENDPOINTS.SPORTS.LINEOUT.TEASER_EVENTS,
    request
  );

  return camelizeKeys<Response>(response);
};
