import type { EventId, MarketId, TournamentId } from './base';

export type DateFilterValue = {
  date?: string;
  timeRange?: number[];
  tzDiff: number;
};

export type Line = {
  dateFilterValue?: DateFilterValue | null;
  eventsIds: EventId[];
  eventsMarketsIds: Record<EventId, MarketId[]>;
  initialEventsLimit?: number;
  isAllEventsLoaded?: boolean;
  isCached?: boolean;
  offset?: number; // do NOT allow explicit 'null'
};

export type EventsToShow = {
  eventsByTournaments: Record<TournamentId, EventId[]>;
  groupedEvents: EventId[][];
};
