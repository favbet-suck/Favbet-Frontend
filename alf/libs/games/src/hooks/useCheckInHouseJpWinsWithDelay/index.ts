import { useEffect } from 'react';
import { useGetInHouseJackpotSettings } from '@namespace/cms';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { inHouseJackpotsActions } from '../../jackpotsStore';

const getIsDelayTimePassed = (casinoShowDelayMinutes: number) => {
  const showDelayInMs = casinoShowDelayMinutes * 60 * 1000;

  const currentDateTime = new Date().getTime();
  const lastTimeChecked = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.CASINO_JP_WIN_LAST_CHECKED,
    0
  );
  return currentDateTime - lastTimeChecked > showDelayInMs;
};

export const useCheckInHouseJpWinsWithDelay = (
  showInhouseJackpot?: boolean
): void => {
  const { FETCH_IN_HOUSE_JACKPOT_WINS } = inHouseJackpotsActions;
  const { winNotification = {} } = useGetInHouseJackpotSettings();
  const { casinoShowDelayMinutes = 30 } = winNotification;
  const isLoggedIn = useIsLoggedIn();

  useEffect(() => {
    const isLogicEnabled =
      showInhouseJackpot && winNotification.isShowOnCasino && isLoggedIn;

    const isDelayTimePassed = isLogicEnabled
      ? getIsDelayTimePassed(casinoShowDelayMinutes)
      : false;

    if (isLogicEnabled && isDelayTimePassed) {
      FETCH_IN_HOUSE_JACKPOT_WINS();
      setLocalStorageValue(
        LOCAL_STORAGE_KEYS.CASINO_JP_WIN_LAST_CHECKED,
        new Date().getTime()
      );
    }
  }, [
    FETCH_IN_HOUSE_JACKPOT_WINS,
    casinoShowDelayMinutes,
    isLoggedIn,
    showInhouseJackpot,
    winNotification.isShowOnCasino
  ]);
};
