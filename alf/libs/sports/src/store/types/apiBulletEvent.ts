import type { EventId, ParticipantId, ResultTypeId, ScopeId } from './base';
import type { Event, EventRtsData, EventTimer } from './event';

export type EventInsert = Pick<
  Event,
  | 'categoryId'
  | 'categoryIsSummaries'
  | 'categoryName'
  | 'categoryWeigh'
  | 'countryId'
  | 'eventBroadcastUrl'
  | 'eventCommentTemplateComment'
  | 'eventDt'
  | 'eventEdition'
  | 'eventEnetId'
  | 'eventEnetStatUrl'
  | 'eventId'
  | 'eventLinePosition'
  | 'eventName'
  | 'eventResultId'
  | 'eventResultName'
  | 'eventResultTotal'
  | 'eventResultTotalJson'
  | 'eventRtsData'
  | 'eventStatusDescName'
  | 'eventStatusType'
  | 'eventTimer'
  | 'eventTv'
  | 'eventWeigh'
  | 'marketCount'
  | 'participants'
  | 'scoreboard'
  | 'serviceId'
  | 'sportId'
  | 'sportName'
  | 'sportWeigh'
  | 'sportformResultTypes'
  | 'tournamentId'
  | 'tournamentIsSummaries'
  | 'tournamentName'
  | 'tournamentWeigh'
> & {
  eventTvChannel?: unknown | null;
  eventTvChannelCountries?: unknown | null;
  liveId?: number | null;
  marketCountActive?: number | null;
  sportShortName?: string | null;
};

export type EventResult = Record<string, unknown>;

export type EventUpdate = Pick<
  Event,
  | 'eventBroadcastUrl'
  | 'eventCommentTemplateComment'
  | 'eventDt'
  | 'eventEdition'
  | 'eventEnetId'
  | 'eventEnetStatUrl'
  | 'eventId'
  | 'eventName'
  | 'eventRtsData'
  | 'eventStatusDescName'
  | 'eventTag'
  | 'eventTv'
  | 'eventWeigh'
> & {
  eventTvChannel?: unknown | null;
  eventTvChannelCountries?: unknown | null;
};

export type EventUpdateResult = Pick<
  Event,
  | 'eventEnetStatUrl'
  | 'eventId'
  | 'eventResultId'
  | 'eventResultName'
  | 'eventResultShortName'
  | 'eventResultTotal'
  | 'eventResultTotalJson'
  | 'eventRtsData'
  | 'participants'
  | 'scoreboard'
  | 'sportId'
>;

export type EventRtsUpdate = {
  eventId: EventId;
  type?: EventRtsData | EventRtsData[]; // it's only a guess from 'eventUpdateRts()', can't verify it
} & Record<string, unknown>;

export type EventSuspend = { eventId: EventId };
export type EventUnsuspend = { eventId: EventId };

export type EventTimerSet = EventTimer & {
  eventId: EventId;
  timerServer: number;
};

export type EventServing = Pick<Event, 'eventId' | 'eventServing'>;

export type EventSetInProgress = Pick<
  Event,
  | 'categoryId'
  | 'eventDt'
  | 'eventId'
  | 'eventLinePosition'
  | 'eventResultId'
  | 'eventResultName'
  | 'eventResultTotal'
  | 'eventStatusType'
  | 'serviceId'
  | 'sportId'
  | 'tournamentId'
>;

export type EventSetFinished = Pick<
  Event,
  | 'eventId'
  | 'eventResultId'
  | 'eventResultName'
  | 'eventResultTotal'
  | 'serviceId'
>;

export type EventSetCancelled = { eventId: EventId } & Record<string, unknown>;

export type EventDelete = Pick<
  Event,
  | 'categoryId'
  | 'eventDt'
  | 'eventId'
  | 'eventLinePosition'
  | 'eventResultId'
  | 'eventResultName'
  | 'eventResultTotal'
  | 'eventStatusType'
  | 'serviceId'
  | 'sportId'
  | 'tournamentId'
>;

export type EventSetScore = {
  eventId: EventId;
  participantId: ParticipantId;
  resultGameDt: number;
  resultGameId: number;
  resultTypeId: ResultTypeId;
  resultTypeName: string;
  scopeId: ScopeId;
  scopeName?: string;
  value: number;
};

export type EventUndoScore = {
  eventId: EventId;
  resultGameId: number;
  resultTypeId: ResultTypeId;
};

export type ApiEventMessage = EventInsert &
  EventUpdate &
  EventUpdateResult &
  EventRtsUpdate &
  EventSuspend &
  EventUnsuspend &
  EventTimerSet &
  EventServing &
  EventSetInProgress &
  EventSetFinished &
  EventSetCancelled &
  EventDelete &
  EventSetScore &
  EventUndoScore;

export type EventCommonUpdate = EventUpdate & EventUpdateResult & EventResult;
