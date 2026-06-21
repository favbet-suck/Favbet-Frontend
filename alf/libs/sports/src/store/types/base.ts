import { MODE } from '../../constants';

export type EntityNode<TId extends string | number, T> = {
  data: Record<TId, T>;
  ids: TId[];
};

export type ServiceId = (typeof MODE)['PRE_MATCH'] | (typeof MODE)['IN_PLAY'];

export type Mode = (typeof MODE)[keyof typeof MODE];

export type SportId = number;

export type CategoryId = number;

export type TournamentId = number;

export type EventId = number;

export type EventParticipantId = number;

export type ParticipantId = number;

export type MarketTemplateId = number;

export type MarketTemplateViewId = number;

export type MarketId = number;

export type MarketTypeId = number;

export type MarketGroupId = number;

export type ResultTypeId = number;

export type ScopeId = number;

export type Lang = string;

export type OutcomeId = number;

export type OutcomeTypeId = number;

export type PartnerId = number;

export type PresetId = string;

export type TeaserId = string;

export type Teaser2Id = string;

export type CountryId = number;

export type SportFormId = number;

export type LineKey = string;

export type DataCachingTime = number | null;

export type DataLoadState = {
  dataCachingTime?: DataCachingTime;
  isLoaded: boolean;
  lang?: Lang;
};
