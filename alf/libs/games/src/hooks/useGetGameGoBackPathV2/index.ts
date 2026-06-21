import { useMemo } from 'react';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';

export const useGetGameGoBackPathV2 = (
  casinoLobbyUrl: string
): {
  gameGoBackPath: string;
  hasHistory: boolean;
} => {
  const prevPathnameFromSession = getSessionStorageValue(
    SESSION_STORAGE_KEYS.PREV_PATHNAME,
    ''
  );
  const hasHistory = !!prevPathnameFromSession;

  const gameGoBackPath = !hasHistory ? casinoLobbyUrl : prevPathnameFromSession;

  return useMemo(
    () => ({
      gameGoBackPath,
      hasHistory
    }),
    [gameGoBackPath, hasHistory]
  );
};
