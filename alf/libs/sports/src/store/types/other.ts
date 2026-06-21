import { SORT_MAP } from '../../constants';
import type { CategoryId, EventId, SportId } from './base';
import type { Scoreboard } from './event';

// export type Mode = (typeof MODE)[keyof typeof MODE];

export type Favorites = {
  categories?: CategoryId[];
  events?: EventId[];
  sports?: SportId[];
};

export type PrevEventScore = {
  eventId: EventId;
  eventResultTotal?: string | null;
  scoreboard?: Scoreboard | null;
};

export type SortEventBy = (typeof SORT_MAP)[keyof typeof SORT_MAP];
