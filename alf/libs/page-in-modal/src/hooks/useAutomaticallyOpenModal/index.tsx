import { useCallback, useEffect, useRef, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useAddSearchParams, useMatchPath } from '@namespace/router';
import { useIsAuthInModalOpened } from '../useIsAuthInModalOpened';

const { USER_OPENED_AUTH_MODAL, AUTH_MODAL_SHOWED_AUTOMATICALLY } =
  LOCAL_STORAGE_KEYS;

const oneDay = 24 * 60 * 60 * 1000;

export const useAutomaticallyOpenModal = ({
  delay,
  reopenDelay,
  showAgainInterval = oneDay,
  enabled = false,
  hasBeenLoggedIn = false
}: {
  delay: number;
  reopenDelay: number;
  showAgainInterval: number;
  enabled: boolean;
  hasBeenLoggedIn: boolean;
}) => {
  const timerRef = useRef<NodeJS.Timeout | null>(null); // For delay before showing modal
  const authModalRedisplayTimerRef = useRef<NodeJS.Timeout | null>(null); // For recurring time checks
  const wasOpenedAutomaticallyRef = useRef<boolean>(false); // Track IF modal was opened automatically at current time
  const isInitialLaunchRef = useRef<boolean>(true);

  const [openCount, setOpenCount] = useState<number>(0);
  const [modalShowedAutomaticallyAt, setModalShowedAutomaticallyAt] =
    useState<string>(
      // timestamp of last modal show
      getLocalStorageValue(AUTH_MODAL_SHOWED_AUTOMATICALLY)
    ); // Track WHEN modal was opened automatically

  const [userOpenedAuthModal, setUserOpenedAuthModal] = useState<boolean>(
    getLocalStorageValue(USER_OPENED_AUTH_MODAL)
  );

  const authModalOpened = useIsAuthInModalOpened();

  const addSearchParams = useAddSearchParams();
  const { register, login, promotions } = useGeneralRoutes();

  const isPromosPage = !isEmpty(
    useMatchPath([promotions], {
      catchAll: true,
      isReturnFullMatch: true
    })
  );

  const isPromosPageRef = useRef(isPromosPage);
  isPromosPageRef.current = isPromosPage;

  const modalShowedOnce = openCount === 1;
  const modalNotShowedYet = openCount === 0;

  /**
   * Mark that user has opened a modal manually
   * This prevents automatic modal from showing in the future and stops the flow
   */
  const setHasModalBeenOpened = () => {
    setUserOpenedAuthModal(true);
    setLocalStorageValue(USER_OPENED_AUTH_MODAL, 'true');
  };

  /**
   * Open the auth modal and update storage
   * This is called when the automatic modal should be shown
   */
  const openModal = useCallback(() => {
    if (isPromosPageRef.current) {
      return;
    }
    setOpenCount((prev) => prev + 1);
    addSearchParams(
      { automatically: 'true' },
      hasBeenLoggedIn ? login : register,
      true
    );
    const showModalTime = Date.now().toString();
    // To mark that modal was opened automatically, not manually
    wasOpenedAutomaticallyRef.current = true; // Mark popup as opened automatically
    // Only store timestamp of automatic modal show, don't mark as manually opened
    setModalShowedAutomaticallyAt(showModalTime);
    setLocalStorageValue(AUTH_MODAL_SHOWED_AUTOMATICALLY, showModalTime);

    if (authModalRedisplayTimerRef.current) {
      clearTimeout(authModalRedisplayTimerRef.current);
      authModalRedisplayTimerRef.current = null;
    }
  }, [addSearchParams, hasBeenLoggedIn, login, register]);

  const clearTimers = () => {
    if (authModalRedisplayTimerRef.current) {
      clearTimeout(authModalRedisplayTimerRef.current);
      authModalRedisplayTimerRef.current = null;
    }
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    if (enabled && !userOpenedAuthModal && !isPromosPage) {
      // If popup is opened manually
      if (authModalOpened && !wasOpenedAutomaticallyRef.current) {
        // Set local storage to mark that popup was opened manually, stop iteration and clear timers
        setHasModalBeenOpened();
        clearTimers();

        return undefined;
      }

      if (
        isInitialLaunchRef.current &&
        modalShowedAutomaticallyAt &&
        !authModalOpened
      ) {
        const targetTime =
          Number(modalShowedAutomaticallyAt) + (showAgainInterval || oneDay);

        const timeoutDuration = targetTime - Date.now();

        const finalTimeout = Math.max(timeoutDuration, delay);

        authModalRedisplayTimerRef.current = setTimeout(
          openModal,
          finalTimeout
        );
      } else if (
        !authModalOpened &&
        !authModalRedisplayTimerRef.current &&
        (modalNotShowedYet ||
          (modalShowedOnce && reopenDelay && !authModalOpened))
      ) {
        timerRef.current = setTimeout(
          openModal,
          modalShowedOnce ? reopenDelay : delay
        );
      }

      isInitialLaunchRef.current = false;
    } else {
      clearTimers();
    }

    return undefined;
  }, [
    enabled,
    delay,
    showAgainInterval,
    modalShowedAutomaticallyAt,
    authModalOpened,
    openModal,
    userOpenedAuthModal,
    reopenDelay,
    modalShowedOnce,
    modalNotShowedYet,
    isPromosPage
  ]);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);
};
