import { useMemo } from 'react';
import { assoc, flatten, indexBy, pipe, prop, values } from 'ramda';
import { useGeneralRoutes } from '@namespace/cms';
import { MODE } from '../../constants';
import { useSportsbookStore } from '../../store';

const useIndexedSports = () => {
  const sports = useSportsbookStore('sports');

  return useMemo(
    () => pipe(values, flatten, indexBy(prop('sportId')))(sports),
    [sports]
  );
};

export const useEventsLinks = (events) => {
  const { preMatchEvent, liveEvent } = useGeneralRoutes();
  const sports = useIndexedSports();

  return useMemo(
    () =>
      events.reduce((acc, { eventId, serviceId, sportId, inprogress }) => {
        const sport = sports[sportId];
        const serviceLink =
          serviceId === MODE.IN_PLAY ? liveEvent : preMatchEvent;

        if (!sportId || !sport) {
          return acc;
        }

        const { sportSlug } = sport;

        const url = inprogress
          ? `${liveEvent}/${sportSlug}/${eventId}`
          : `${serviceLink}/${sportSlug}/${eventId}`;

        return assoc(eventId, url, acc);
      }, {}),
    [events, liveEvent, preMatchEvent, sports]
  );
};
