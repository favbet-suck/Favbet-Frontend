import { pathOr, prop } from 'ramda';
import { MODE } from '../../../constants';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { EventId, ServiceId, SportId, SportsBook } from '../../types';

export const selectFavoriteEventsCounter = (
  serviceIds: ServiceId[] = [MODE.PRE_MATCH],
  sportId?: SportId | null
) =>
  createSbSelector(
    [
      pathOr<EventId[]>([], ['favorites', 'events']),
      prop<SportsBook, 'events'>('events')
    ],
    (favoriteEvents, events): number =>
      favoriteEvents.filter((eventId) => {
        const event = events[eventId];

        if (!serviceIds.includes(event?.serviceId)) {
          return false;
        }

        return sportId == null || event?.sportId === sportId;
      }).length
  );

export const useFavoriteEventsCounter = (
  serviceIds: ServiceId[],
  sportId?: SportId | null
): number =>
  useSportsbookSelector(selectFavoriteEventsCounter, [serviceIds, sportId]);
