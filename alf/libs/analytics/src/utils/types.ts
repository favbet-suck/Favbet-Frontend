import { OPTIMOVE_EVENTS } from '../constants';

export type GtmParams = {
  event_category: string;
  event_label: string;
};

export type ActionAttributes = {
  userId?: string | number;
  affiliate?: string;
  [key: string]: string | number | undefined | unknown;
};

export type OptimoveEventType =
  (typeof OPTIMOVE_EVENTS)[keyof typeof OPTIMOVE_EVENTS];

export type OptimoveActionBody = Record<string, unknown>;
