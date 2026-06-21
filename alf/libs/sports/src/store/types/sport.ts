import type { SportId } from './base';

export type Sport = {
  eventCount: number;
  sportId: SportId;
  sportName: string;
  sportShortName: string;
  sportSlug: string;
  sportWeigh: number;
};
