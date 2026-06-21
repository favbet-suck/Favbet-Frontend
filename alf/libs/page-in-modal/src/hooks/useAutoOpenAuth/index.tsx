import { useOtherSettings } from '@namespace/cms';
import {
  getLocalStorageValue,
  IS_PRERENDER,
  LOCAL_STORAGE_KEYS
} from '@namespace/helpers';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { useAutomaticallyOpenModal } from '../useAutomaticallyOpenModal';

type UseAutoOpenAuthProps = {
  enabled: boolean;
  delay: number;
  reopenDelay?: number;
  showAgainIntervalHours: number;
};

/*
 * Storage Keys Used:
 * - HAS_BEEN_LOGGED_IN, USER_PREVIOUSLY_WAS_LOGGED_IN_MARKER, LAST_LOGIN_TIMESTAMP: Tracks if user has been logged in before
 * - USER_OPENED_AUTH_MODAL: Tracks if user has manually opened any auth modal
 * - AUTH_MODAL_SHOWED_AUTOMATICALLY: Timestamp of last automatic modal show
 */

const {
  HAS_BEEN_LOGGED_IN,
  USER_PREVIOUSLY_WAS_LOGGED_IN_MARKER,
  USER_OPENED_AUTH_MODAL,
  LAST_LOGIN_TIMESTAMP
} = LOCAL_STORAGE_KEYS;

export const useAutoOpenAuth = () => {
  const {
    autoOpenSignUpModalConfig
  }: { autoOpenSignUpModalConfig?: UseAutoOpenAuthProps } = useOtherSettings();

  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const isGuestUser = userInfoLoaded && !isLoggedIn;

  const hasModalBeenOpened: boolean = getLocalStorageValue(
    USER_OPENED_AUTH_MODAL
  );
  const hasBeenLoggedIn: boolean =
    getLocalStorageValue(HAS_BEEN_LOGGED_IN) ||
    getLocalStorageValue(USER_PREVIOUSLY_WAS_LOGGED_IN_MARKER) ||
    getLocalStorageValue(LAST_LOGIN_TIMESTAMP);

  const {
    enabled = false,
    delay = 5000,
    reopenDelay = 0,
    showAgainIntervalHours = 24
  } = autoOpenSignUpModalConfig || {};

  const shouldShowModal =
    !IS_PRERENDER && !hasModalBeenOpened && isGuestUser && enabled;

  // Convert showAgainInterval from hours to milliseconds
  const showAgainIntervalMs = showAgainIntervalHours * 60 * 60 * 1000;

  useAutomaticallyOpenModal({
    delay,
    reopenDelay,
    showAgainInterval: showAgainIntervalMs,
    enabled: shouldShowModal,
    hasBeenLoggedIn
  });
};
