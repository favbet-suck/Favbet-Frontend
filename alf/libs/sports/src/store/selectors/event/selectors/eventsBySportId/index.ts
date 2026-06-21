import { createSbSelector } from '../../../../store';
import type { SportId } from '../../../../types';

export const selectEventsBySportId = (sportId: SportId) =>
  createSbSelector([(state) => state.events], (events) =>
    Object.values(events).filter((event) => event.sportId === sportId)
  );
