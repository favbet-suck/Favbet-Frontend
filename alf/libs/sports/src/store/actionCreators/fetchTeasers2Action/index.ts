import { flatten, groupBy } from 'lodash-es';
import { asyncAttempt } from '@namespace/helpers';
import { getTeaserEvents } from '../../../api/getTeaserEvents';
import { getTeasers2 } from '../../../api/getTeasers';
import { setTeasers } from '../../reducers/sports';
import { useSportsbookStore } from '../../store';
import { LineKey } from '../../types';

export const fetchTeasers2Action = async ({
  lineKey,
  teasersNames,
  lang
}: {
  lineKey: LineKey;
  teasersNames?: string[];
  lang: string;
}) => {
  const { setState } = useSportsbookStore;

  setState({ isTeasersLoading: true });

  const [getTeasersError, teasers] = await asyncAttempt(getTeasers2, {
    teasersNames
  });

  if (getTeasersError) {
    setState({ isTeasersLoading: false });
    return;
  }

  const eventsByServiceId = groupBy(teasers, 'serviceId');
  const serviceIds = Object.keys(eventsByServiceId);
  const events = flatten(
    await Promise.all(
      serviceIds.map(async (serviceId) => {
        const eventsRequest = eventsByServiceId[serviceId].map(
          ({
            eventId,
            marketId,
            marketTemplateId,
            resultTypeId,
            availableInLive
          }) => {
            return {
              eventId,
              marketId,
              marketTemplateId,
              resultTypeId,
              availableInLive
            };
          }
        );

        const [getTeaserEventsError, { teasers: result = [] } = {}] =
          await asyncAttempt(getTeaserEvents, {
            lang,
            events: eventsRequest
          });

        if (getTeaserEventsError) {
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
    marketsKey: 'markets'
  });
};
