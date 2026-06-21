import { FIELD_NAMES } from '../constants';
import type { BroadcastData, BroadcastProviderPatterns } from '../types';
import { ensureArray } from './ensureArray';
import { MATCHERS } from './matchers';

export const getBroadcastProvider = (
  broadcastProviderPatterns: BroadcastProviderPatterns,
  broadcastData: BroadcastData
) => {
  for (const fieldName of FIELD_NAMES) {
    const fieldPatterns = broadcastProviderPatterns[fieldName];
    const fieldData = broadcastData[fieldName];
    const matcher = MATCHERS[fieldName] as (
      data: string | unknown
    ) => (pattern: string | string[] | boolean) => boolean;

    if (fieldData == null || fieldPatterns == null) {
      continue;
    }

    for (const [name, patterns] of Object.entries(fieldPatterns)) {
      const patternsList = ensureArray(patterns);
      if (patternsList.some(matcher(fieldData))) {
        return `${fieldName}:${name}`;
      }
    }

    return `${fieldName}:unknown`;
  }

  return 'unknown:unknown';
};
