import { fetchVideoStream } from '../../../api/getVideoStream';
import { setEventData } from '../../reducers/sports';
import { EventId, PartnerId } from '../../types';

type FavtvEventStream = {
  stream: string;
  provider: string;
};

export const fetchFavtvEventStreamAction = async ({
  eventId,
  partnerId,
  lang
}: {
  eventId: EventId;
  partnerId: PartnerId;
  lang: string;
}) => {
  const json = (await fetchVideoStream(
    eventId,
    partnerId,
    lang
  )) as FavtvEventStream;
  const { stream: streamUrl, provider } = json ?? {};

  setEventData(eventId, { streamUrl, provider });
};
