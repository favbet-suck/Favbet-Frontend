import { useEffect } from 'react';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setIsShowAfterLoginNotifications
} from '@namespace/helpers';
import { useShowInHouseJpWinNotificationAfterLogin } from '../useShowInHouseJpWinNotificationAfterLogin';

export const useShowAfterLoginJPNotifications = () => {
  const isShowAfterLoginNotifications = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.IS_SHOW_AFTER_LOGIN_NOTIFICATIONS,
    false
  );

  const isJackpotWinNotificationLogicCompleted =
    useShowInHouseJpWinNotificationAfterLogin(isShowAfterLoginNotifications);

  useEffect(() => {
    if (isJackpotWinNotificationLogicCompleted) {
      setIsShowAfterLoginNotifications(false);
    }
  }, [isJackpotWinNotificationLogicCompleted]);
};
