import { DateTime } from 'luxon';
import {
  getLocalStorageValue,
  getSessionStorageValue,
  LOCAL_STORAGE_KEYS,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { RECOMMENDED_MODAL_COOLDOWN_TIME } from '../../../../../constants';
import { DontShowAgainInfo } from '../../types';

/**
 * Determines whether the "Recommended Modal" should be displayed to the user.
 *
 * This function checks two conditions:
 * 1. **Session Cooldown Expiry**: Ensures that the modal hasn't been shown too recently in the current session.
 *    - Uses a timestamp stored in session storage to calculate the time since the last display.
 *    - (isSessionStorageExpired) If the modal hasn't been shown in this session or the cooldown period has passed, it's considered expired.
 *
 * 2. **"Don't Show Again" Period Expiry**: Ensures that the user’s previous request to hide the modal has expired.
 *    - Uses a timestamp and duration stored in local storage to determine if the "don't show again" period has passed.
 *    - (isLocalStorageExpired) If no such info in local storage exists or the period has expired, it's considered expired.
 */
export const shouldShowRecommendedModal = (): boolean => {
  const now = DateTime.now();

  const lastShownSessionTimestamp = getSessionStorageValue<string>(
    SESSION_STORAGE_KEYS.LAST_SHOWN_RECOMMENDED_MODAL_TIMESTAMP
  );
  const lastShownInfo = getLocalStorageValue<DontShowAgainInfo>(
    LOCAL_STORAGE_KEYS.DO_NOT_SHOW_RECOMMENDED_MODAL_INFO
  );

  const isSessionStorageExpired = lastShownSessionTimestamp
    ? now.diff(DateTime.fromISO(lastShownSessionTimestamp)).toMillis() >=
      RECOMMENDED_MODAL_COOLDOWN_TIME
    : true;

  const isLocalStorageExpired = lastShownInfo?.userActionTimestamp
    ? now >
      DateTime.fromISO(lastShownInfo.userActionTimestamp).plus({
        days: lastShownInfo.dontShowAgainDays
      })
    : true;

  return isSessionStorageExpired && isLocalStorageExpired;
};
