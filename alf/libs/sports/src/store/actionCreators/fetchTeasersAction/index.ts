import { flatten, groupBy } from 'lodash-es';
import { asyncAttempt } from '@namespace/helpers';
import { getEvents } from '../../../api/getEvents';
import { getTeasers } from '../../../api/getTeasers';
import { setTeasers } from '../../reducers/sports';
import { LineKey, type ServiceId } from '../../types';

export const fetchTeasersAction = async ({
  lineKey,
  lang
}: {
  lineKey: LineKey;
  lang: string;
}) => {
  const { teasers = [] } = await getTeasers();
  const eventsByServiceId = groupBy(teasers, 'serviceId');
  const serviceIds = Object.keys(eventsByServiceId);
  const events = flatten(
    await Promise.all(
      serviceIds.map(async (serviceId) => {
        const eventIds = eventsByServiceId[serviceId]
          .map(({ eventId }) => eventId)
          .filter(Boolean);

        const [error, { result = [] } = {}] = await asyncAttempt(getEvents, {
          lang,
          serviceId: Number(serviceId) as ServiceId,
          eventIds
        });

        if (error) {
          return [];
        }

        return result;
      })
    )
  );

  setTeasers({
    // @ts-expect-error TODO: fix types after migration to typed store
    teasers,
    teasersLoaded: true,
    events,
    lineKey,
    marketsKey: 'headMarkets'
  });
};
