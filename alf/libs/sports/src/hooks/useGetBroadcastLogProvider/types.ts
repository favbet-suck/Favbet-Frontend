import type { EventId } from '../../store/types';
import { FIELD_NAMES } from './constants';

export type UseGetBroadcastLogProvider = (args: {
  eventId: EventId;
}) => string | null;

type FieldName = (typeof FIELD_NAMES)[number];

export type Pattern = string[] | boolean;

export type BroadcastProviderPatterns = {
  [fieldName in FieldName]?: {
    [providerName in string]: Pattern;
  };
};

export type BroadcastData = {
  broadcast?: string | null;
  eventBroadcastUrl?: string | null;
  eventTv?: unknown;
};
