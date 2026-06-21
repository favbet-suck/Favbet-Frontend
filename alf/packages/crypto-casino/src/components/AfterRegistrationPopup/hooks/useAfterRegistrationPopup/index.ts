import { useCallback, useEffect, useMemo, useState } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  MODAL_QUERY_PARAMETER_NAME,
  setLocalStorageValue
} from '@namespace/helpers';
import { useMatchPaths, useURLParams } from '@namespace/router';
import { useIsUserMadeDeposit } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';

const afterRegistrationPopupShowLogAction = (params: {
  userId: number;
  trigger: string;
  isPWA: boolean;
  delay: number;
}) => {
  const localStorageTriggerValue = getLocalStorageValue<string>(
    LOCAL_STORAGE_KEYS.AFTER_REGISTRATION_POPUP_SHOW_TRIGGER
  );

  if (localStorageTriggerValue && localStorageTriggerValue === params.trigger) {
    return;
  }

  setLocalStorageValue(
    LOCAL_STORAGE_KEYS.AFTER_REGISTRATION_POPUP_SHOW_TRIGGER,
    params.trigger
  );

  logAction(LOG_ACTIONS.AFTER_REGISTRATION_BONUS_POPUP_SHOW, params);
};

export const useAfterRegistrationPopup = (isFromPopup = false) => {
  const { deposit } = useGeneralRoutes();
  const { afterRegistrationBonusPopup } = useOtherSettings();
  const { isPWA } = useDeviceStore();
  const searchParams = useURLParams();
  const {
    bonusLifetime = 60 * 60 * 24 * 7, // 7 days
    popupShowDelay = 6,
    popupCloseLimitTimes = 2,
    bonusCountDownTime = 900 // 15 minutes
  } = afterRegistrationBonusPopup || {};
  const { registrationDate, id: userId } = useUserStore([
    'id',
    'registrationDate'
  ]);
  const isUserMadeDeposit = useIsUserMadeDeposit();

  const { times: popupClosedTimes = 0, lastClosedTime } =
    getLocalStorageValue<{ times: number; lastClosedTime: number }>(
      LOCAL_STORAGE_KEYS.AFTER_REGISTRATION_POPUP_CLOSED
    ) || {};
  const lastShownTime = getLocalStorageValue<number | null>(
    LOCAL_STORAGE_KEYS.AFTER_REGISTRATION_POPUP_COUNTDOWN_STARTED_AT
  );
  const lastLoginTimestamp = getLocalStorageValue<number>(
    LOCAL_STORAGE_KEYS.LAST_LOGIN_TIMESTAMP
  );
  const isPopupClosedLimitReached = popupClosedTimes >= popupCloseLimitTimes;
  const isOnDepositRoute = !!useMatchPaths([deposit]);
  const pagePath = searchParams[MODAL_QUERY_PARAMETER_NAME];
  const isDepositModalOpen = pagePath?.startsWith(deposit);
  const isDepositPage = isOnDepositRoute || isDepositModalOpen;
  const isBonusExpired =
    new Date(registrationDate).getTime() + bonusLifetime * 1000 < Date.now();
  const isClosedDuringLastSession =
    lastClosedTime && lastClosedTime > lastLoginTimestamp;
  const isShownDuringLastSession =
    lastShownTime && lastShownTime > lastLoginTimestamp;

  const [isVisible, setIsVisible] = useState(false);
  const [countdownTime, setCountdownTime] = useState<number | undefined>();

  const onCloseHandler = useCallback(() => {
    setIsVisible(false);
    setLocalStorageValue(LOCAL_STORAGE_KEYS.AFTER_REGISTRATION_POPUP_CLOSED, {
      times: popupClosedTimes + 1,
      lastClosedTime: Date.now()
    });
  }, [popupClosedTimes]);

  const isShouldBeVisible =
    !isDepositPage &&
    !isPopupClosedLimitReached &&
    !isUserMadeDeposit &&
    !isBonusExpired &&
    !isClosedDuringLastSession;

  useEffect(() => {
    if (isFromPopup) {
      if (
        isShownDuringLastSession &&
        isDepositPage &&
        !isClosedDuringLastSession
      ) {
        logAction(LOG_ACTIONS.AFTER_REGISTRATION_BONUS_POPUP_CLOSE, {
          userId,
          status: 'deposit'
        });
        onCloseHandler();
      }
    }
  }, [
    isDepositPage,
    isFromPopup,
    isShownDuringLastSession,
    userId,
    isClosedDuringLastSession
  ]);

  useEffect(() => {
    if (isFromPopup) {
      if (isShouldBeVisible) {
        const timeout = setTimeout(() => {
          afterRegistrationPopupShowLogAction({
            userId,
            trigger: popupClosedTimes === 0 ? 'first' : 'reopen',
            isPWA,
            delay: popupShowDelay
          });

          const countdownStartedAt = getLocalStorageValue<number | null>(
            LOCAL_STORAGE_KEYS.AFTER_REGISTRATION_POPUP_COUNTDOWN_STARTED_AT
          );

          if (!countdownStartedAt || countdownStartedAt < lastLoginTimestamp) {
            setLocalStorageValue(
              LOCAL_STORAGE_KEYS.AFTER_REGISTRATION_POPUP_COUNTDOWN_STARTED_AT,
              Date.now()
            );
            setCountdownTime(bonusCountDownTime * 1000);
          } else {
            setCountdownTime(
              bonusCountDownTime * 1000 - (Date.now() - countdownStartedAt)
            );
          }

          setIsVisible(true);
        }, popupShowDelay * 1000);

        return () => clearTimeout(timeout);
      }

      setIsVisible(false);
    }

    return () => {};
  }, [
    bonusCountDownTime,
    isFromPopup,
    isPWA,
    isShouldBeVisible,
    lastLoginTimestamp,
    popupClosedTimes,
    popupShowDelay,
    userId
  ]);

  return useMemo(
    () => ({
      isVisible,
      isShouldBeVisible,
      countdownTime,
      onCloseHandler
    }),
    [isVisible, onCloseHandler, isShouldBeVisible, countdownTime]
  );
};
