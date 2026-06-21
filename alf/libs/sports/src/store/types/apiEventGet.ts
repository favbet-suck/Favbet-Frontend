import type { MarketId, MarketTemplateId, ResultTypeId } from './base';
import type { Event } from './event';
import type { Market, Outcome } from './market';

export type ApiOutcome = Outcome;

export type ApiMarket = Omit<Market, 'outcomeIds'> & {
  outcomes: ApiOutcome[];
};

export type ApiEvent = Omit<Event, 'isCachedEvent'> & {
  headMarkets?: ApiMarket[];
};

export type ApiTeaserEvent = Pick<
  Event,
  | 'categoryId'
  | 'categoryName'
  | 'categoryWeigh'
  | 'countryId'
  | 'eventBroadcastUrl'
  | 'eventCommentTemplateComment'
  | 'eventDt'
  | 'eventEdition'
  | 'eventEnetId'
  | 'eventId'
  | 'eventLinePosition'
  | 'eventName'
  | 'eventResultName'
  | 'eventResultShortName'
  | 'eventResultTotal'
  | 'eventResultTotalJson'
  | 'eventServing'
  | 'eventTag'
  | 'eventTimer'
  | 'eventTv'
  | 'eventWeigh'
  | 'participants'
  | 'serviceId'
  | 'sportId'
  | 'sportName'
  | 'sportWeigh'
  | 'tournamentId'
  | 'tournamentName'
  | 'tournamentWeigh'
> & {
  isAvailableInLive: boolean;
  marketId: MarketId;
  marketTemplateId: MarketTemplateId;
  markets?: ApiMarket[];
  resultTypeId: ResultTypeId;
};
