import type { ApiEventMessage } from './apiBulletEvent';
import type { EventId, MarketId, OutcomeId } from './base';
import type { Market, Outcome } from './market';
import type { SportsBook } from './store';

// NB All Message Data Types should be replaced with zod schemas

// region Markets Message Data Types

export type BulletOutcome = {
  outcomeId: OutcomeId;
};

export type BulletOutcomeUpdate = {
  eventId: EventId;
  outcomes: BulletOutcome[];
};

export type BulletMarketOutcome = Omit<
  Outcome,
  'outcomeTag' | 'outcomeTypeId' | 'participantNumber'
>;

export type BulletMarketUpdate = Omit<
  Market,
  'betBuilder' | 'increasedOdds' | 'marketSuspend' | 'outcomeIds'
> & {
  marketIdOld?: MarketId | null;
  marketIsHead?: string;
  marketIsTrade?: boolean;
  marketSuspend: string;
  outcomes: BulletMarketOutcome[];
};

// endregion Markets Message data types

export type BulletMessageData = BulletOutcomeUpdate &
  BulletMarketUpdate &
  ApiEventMessage;

export type BulletMessage = {
  type?: string;
  data: BulletMessageData; // NB all the code is already written in a way that assumes data cannot be null
};

export type BulletReducer = (
  state: SportsBook,
  data: BulletMessageData[]
) => Partial<SportsBook> | null;
