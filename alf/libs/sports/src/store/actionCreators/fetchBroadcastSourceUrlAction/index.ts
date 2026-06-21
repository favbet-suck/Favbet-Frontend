import { getBroadcastStream } from '../../../api';
import { setEventData } from '../../reducers/sports';
import { EventId, PartnerId } from '../../types';

export const fetchBroadcastSourceUrlAction = async ({
  partnerId,
  eventId,
  userId,
  streamId,
  isDesktopDevice
}: {
  partnerId: PartnerId;
  eventId: EventId;
  userId?: number;
  streamId: string;
  isDesktopDevice: boolean;
}) => {
  const streamUrl = await getBroadcastStream({
    partnerId,
    eventId,
    userId,
    streamId,
    streamType: isDesktopDevice ? 'dash-manifest' : 'hls'
  });

  setEventData(eventId, { streamUrl });
};
