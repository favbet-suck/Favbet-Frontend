import type { FormFactor } from '@namespace/device';
import type { EventId, Lang, PresetId, ServiceId } from './base';
import type { Event } from './event';
import type { Tournament } from './tournament';

export type SlideCurrencyImage = {
  currency?: string;
  imagePath?: string;
  imagePathDark?: string;
};

// I'm not sure if this is the correct type, but the code from TopEvents leads to getSlideImage() which assumes this shape.
export type SlideImage = {
  imagePath?: string;
  lang?: Lang;
  link?: string;
  linkDark?: string;
  imagesPerCurrency?: SlideCurrencyImage[];
  imagePathDark?: string;
};

export type TopEventPlatformConfig = {
  defaultImageLink?: string;
  defaultImageLinkDark?: string;
  images: SlideImage[];
  translationKey: string;
};

export type TopEventEvent = Pick<
  Event,
  | 'categoryId'
  | 'eventId'
  | 'serviceId'
  | 'sportId'
  | 'tournamentId'
  | 'inprogress'
>;

export type TopEventTournament = Pick<
  Tournament,
  'categoryId' | 'sportId' | 'tournamentId'
> & {
  serviceId: ServiceId;
  events: { eventId: EventId }[]; // never saw this type of event, but in code we only use eventId
};

export type TopEvent = {
  [key in FormFactor]: TopEventPlatformConfig;
} & {
  enabled: boolean;
  events: TopEventEvent[];
  from: string | null;
  to: string | null;
  presetId: PresetId;
  presetName: string;
  source: 'events' | 'tournaments';
  tournaments: TopEventTournament[];
  translation?: string; // TODO never saw it in runtime, investigate
};

export type ParsedTopEvent = TopEvent & {
  icon?: string;
  translation: string;
};
