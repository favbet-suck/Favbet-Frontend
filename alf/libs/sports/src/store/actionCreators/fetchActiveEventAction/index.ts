import { getEvent } from '../../../api/getEvent';
import { setEvent } from '../../reducers/sports';
import { EventId, LineKey, ServiceId } from '../../types';

export const fetchActiveEventAction = async ({
  eventId,
  lang,
  lineKey,
  serviceId
}: {
  eventId: EventId;
  lang: string;
  lineKey: LineKey;
  serviceId: ServiceId;
}) => {
  const eventNumber = Number(eventId);

  if (!Number.isFinite(eventNumber)) {
    setEvent({
      event: null,
      lineKey
    });
    return;
  }

  const { result = [] } = await getEvent({
    lang,
    eventId: eventNumber,
    serviceId
  });
  const [event] = result;

  setEvent({
    event,
    lineKey
  });
};
