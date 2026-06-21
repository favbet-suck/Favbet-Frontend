import type { Lang, SportId } from './base';
import type { Event } from './event';

export type PopularSport = {
  eventCount?: number | null;
  events?: Event[]; // these events didn't come from "event/get" API, so I only assume they have the same shape
  sportId: SportId;
  sportName: string;
  sportShortName: string;
  sportSlug: string;
  sportWeigh: number;
};

export type PopularBetEventsNode = {
  lang: Lang;
  sports: PopularSport[];
};
