import type { FormFactor } from '@namespace/device';
import type {
  CategoryId,
  EventId,
  MarketId,
  MarketTemplateId,
  ResultTypeId,
  ServiceId,
  SportId,
  TeaserId,
  TournamentId
} from './base';

export type TeaserPlatformConfig = {
  defaultImageLink: string;
  defaultImageLinkDark: string;
  images: string[];
};

export type Teaser = {
  [key in FormFactor]: TeaserPlatformConfig;
} & {
  availableInLive: boolean;
  categoryId: CategoryId;
  createdAt: string;
  createdBy: string;
  enabled: boolean;
  eventId: EventId;
  id: TeaserId;
  marketId: MarketId;
  marketTemplateId: MarketTemplateId;
  resultTypeId: ResultTypeId;
  scrollDelay: number;
  serviceId: ServiceId;
  sportId: SportId;
  teaserName: string;
  tournamentId: TournamentId;
  updatedAt: string;
  updatedBy: string;
};
