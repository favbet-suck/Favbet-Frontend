import {
  EVENT_STATUS,
  EVENT_TIMER_ACTION,
  EVENT_TIMER_DIRECTIONS,
  INCREASED_ODDS,
  PARTICIPANT_TYPE
} from '../../constants';
import type {
  CategoryId,
  CountryId,
  EventId,
  EventParticipantId,
  ParticipantId,
  ResultTypeId,
  ScopeId,
  ServiceId,
  SportFormId,
  SportId,
  TournamentId
} from './base';

export type EventResultTotalJson = {
  byParticipants: unknown[];
  byPeriod: unknown[];
  byPeriodPoint: unknown[];
  currentScore: unknown[];
  showCornerCards: boolean;
  showFieldUrine: boolean;
  total: unknown[];
};

export type EventRtsData = {
  type: string;
  action: string;
  timer: number;
  timer2: number;
  value: number;
};

export type EventStatusType = (typeof EVENT_STATUS)[keyof typeof EVENT_STATUS];

export type EventTimerAction =
  (typeof EVENT_TIMER_ACTION)[keyof typeof EVENT_TIMER_ACTION];

export type EventTimerVector =
  (typeof EVENT_TIMER_DIRECTIONS)[keyof typeof EVENT_TIMER_DIRECTIONS];

export type EventTimer = {
  action: EventTimerAction;
  timer?: number | null;
  timer2?: number | null;
  timerFactor: number;
  timerVector: EventTimerVector;
};

export type EventTv = {
  countries: string[];
  isFta: boolean;
  isHd: boolean;
};

export type IncreasedOdds =
  (typeof INCREASED_ODDS)[keyof typeof INCREASED_ODDS];

export type ParticipantType =
  (typeof PARTICIPANT_TYPE)[keyof typeof PARTICIPANT_TYPE];

export type Participant = {
  eventId: EventId;
  eventParticipantId: EventParticipantId;
  participantCountryId: CountryId;
  participantId: ParticipantId;
  participantLogoUrl: string | null;
  participantMarkDefault: boolean | null;
  participantMarkName: string | null;
  participantMarkShortName: string | null;
  participantName: string;
  participantNumber: number;
  participantType: ParticipantType;
};

export type ScopeItem = {
  number: number;
  value: number;
};

export type ScopeData = [ScopeItem, ScopeItem];

export type ScopeDataNode = {
  scopeData: ScopeData;
  scopeId: ScopeId;
};

export type ByResultTypeNode = {
  resultTypeData: ScopeDataNode[];
  resultTypeId: ResultTypeId;
};

export type Scoreboard = {
  byResultType: ByResultTypeNode[];
  total: ScopeDataNode[];
};

export type EventStatus = {
  inprogress?: boolean;
  finished?: boolean;
  canceled?: boolean;
};

export type Event = EventStatus & {
  betBuilder?: boolean;
  broadcast?: string | null;
  categoryId: CategoryId;
  categoryIsSummaries?: boolean | null;
  categoryName: string;
  categoryWeigh: number;
  countryId: CountryId;
  eventBroadcastUrl?: string | null;
  eventCommentTemplateComment: string[];
  eventDt: number;
  eventEdition?: number | null;
  eventEnetId?: unknown | null;
  eventEnetStatUrl?: string | null;
  eventGroup?: number | null;
  eventId: EventId;
  eventLinePosition?: number;
  eventName: string;
  eventResultId?: number | null;
  eventResultName?: string | null;
  eventResultShortName?: string | null;
  eventResultTotal?: string | null;
  eventResultTotalJson: EventResultTotalJson;
  eventRtsData?: EventRtsData[] | null;
  eventServing?: string | null;
  eventStatusDescName?: string | null;
  eventStatusType: EventStatusType;
  eventTag: string[];
  eventTimer?: EventTimer | null;
  eventTv: EventTv;
  eventWeigh?: number;
  increasedOdds?: IncreasedOdds | null;
  isCachedEvent?: boolean;
  marketCount?: number;
  participants: Participant[];
  scoreHistory: unknown | null;
  scoreboard?: Scoreboard | null;
  serviceId: ServiceId;
  sportId: SportId;
  sportName: string;
  sportWeigh: number;
  sportformId: SportFormId;
  sportformResultTypes: ResultTypeId[];
  streamUrl?: string;
  tournamentId: TournamentId;
  tournamentIsSummaries: boolean;
  tournamentName: string;
  tournamentWeigh: number;
};
