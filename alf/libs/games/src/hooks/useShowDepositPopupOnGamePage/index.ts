import { useEffect } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { REAL_MODE } from '../../constants';
import { GameModeUnion } from '../../types';
import { useGetIsShowDepositPopupOnGameLaunch } from '../useGetIsShowDepositPopupOnGameLaunch';

export const useShowDepositPopupOnGamePage = (playMode: GameModeUnion) => {
  const { customNotification } = useNotifications();

  const getIsShowDepositPopupOnGameLaunch =
    useGetIsShowDepositPopupOnGameLaunch();

  useEffect(() => {
    const isShowDepositPopupOnGameLaunch = getIsShowDepositPopupOnGameLaunch(
      playMode === REAL_MODE
    );

    if (isShowDepositPopupOnGameLaunch) {
      setSessionStorageValue(
        SESSION_STORAGE_KEYS.IS_SHOWED_DEPOSIT_POPUP_ON_GAME_LAUNCH,
        true
      );
      customNotification({
        timeout: null,
        notificationType: NOTIFICATION_TYPES.DEPOSIT_ON_GAME_LAUNCH
      });
      logAction(LOG_ACTIONS.GAME_LAUNCH_DEPOSIT_POPUP_SHOW);
    }
  }, [customNotification, getIsShowDepositPopupOnGameLaunch, playMode]);
};
