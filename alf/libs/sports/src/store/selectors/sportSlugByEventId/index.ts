import { path } from 'ramda';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { Event, EventId, ServiceId } from '../../types';

export const selectSportSlugByEventId = (
  eventId: EventId,
  serviceId: ServiceId
) =>
  createSbSelector(
    [(state) => state.sports, path<Event>(['events', eventId])],
    (sports, event) => {
      const { sportId } = event ?? {};
      const sportByService = sports[serviceId] || [];
      const { sportSlug } =
        sportByService.find(({ sportId: id }) => id === sportId) || {};

      return sportSlug;
    }
  );

export const useSportSlugByEventId = (
  eventId: EventId,
  serviceId: ServiceId
): string | undefined =>
  useSportsbookSelector(selectSportSlugByEventId, [eventId, serviceId]);
