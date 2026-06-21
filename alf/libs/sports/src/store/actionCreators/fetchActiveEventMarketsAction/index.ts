import { getEventMarkets } from '../../../api/getEventMarkets';
import { setEventMarkets } from '../../reducers/sports';
import { EventId, LineKey, ServiceId } from '../../types';

export const fetchActiveEventMarketsAction = async ({
  serviceId,
  eventId,
  lang,
  lineKey
}: {
  serviceId: ServiceId;
  eventId: EventId;
  lang: string;
  lineKey: LineKey;
}) => {
  const { result: eventMarketsData = [] } = await getEventMarkets({
    lang,
    serviceId,
    eventId: Number(eventId)
  });

  setEventMarkets({
    eventMarketsData,
    eventId,
    lineKey
  });
};
