import type {
  EventId,
  MarketGroupId,
  MarketId,
  MarketTemplateId,
  MarketTemplateViewId,
  MarketTypeId,
  OutcomeId,
  OutcomeTypeId,
  ResultTypeId,
  ServiceId,
  SportId
} from './base';
import type { IncreasedOdds } from './event';

export type HeadGroup = {
  marketTemplateId: MarketTemplateId;
  marketTemplateName: string;
  marketTemplateWeight: number;
  marketTypeCount: number;
  marketTypeId: MarketTypeId;
  outcomeTypeNames: string[];
  resultTypeId: ResultTypeId;
  resultTypeName: string;
  resultTypeWeight: number;
  sportId: SportId;
};

export type UnparsedHeadGroup = HeadGroup; // keep separate type for unparsed data

export type UnparsedMarketGroup = {
  marketGroupId: MarketGroupId;
  marketGroupIsHead: string;
  marketGroupName: string;
  rtMt: {
    marketTemplateId: MarketTemplateId;
    resultTypeId: ResultTypeId | null;
  }[][];
};

export type MarketGroup = {
  marketGroupId: MarketGroupId;
  marketGroupName: string;
  marketGroupMarkets: Record<MarketTemplateId, (ResultTypeId | null)[]>;
};

export type Market = {
  betBuilder?: boolean;
  eventId: EventId;
  increasedOdds?: IncreasedOdds | null;
  marketHasParam: boolean;
  marketId: MarketId;
  marketName: string;
  marketOrder: string;
  marketSuspend: boolean;
  marketTemplateId: MarketTemplateId;
  marketTemplateViewId: MarketTemplateViewId;
  marketTemplateViewSchema: string | null;
  marketTemplateWeigh: number;
  outcomeIds: OutcomeId[];
  resultTypeId: ResultTypeId;
  resultTypeName: string;
  resultTypeShortName: string;
  resultTypeWeigh: number;
  serviceId: ServiceId;
  sportId: SportId;
};

export type Outcome = {
  marketId?: MarketId; // is not present on every outcome, probably the result of poor store handling
  outcomeCoef: number;
  outcomeId: OutcomeId;
  outcomeName: string;
  outcomeParam: string | null;
  outcomeShortName: string;
  outcomeTag?: string;
  outcomeTlHeaderName: string | null;
  outcomeTlLeftName: string | null;
  outcomeTypeId?: OutcomeTypeId;
  outcomeVisible: boolean;
  participantNumber?: number;
};
