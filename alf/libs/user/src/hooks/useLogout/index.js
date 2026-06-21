import { useCallback } from 'react';
import { useGetAmplitude } from '@namespace/analytics';
import { useSupport } from '@namespace/chats/src/hooks/useSupport';
import {
  LOCAL_STORAGE_KEYS,
  removeLocalStorageItem,
  removeSessionStorageItem,
  SESSION_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { userActions, useUserStore } from '../../store';

const { FETCH_LOGOUT } = userActions;

export const useLogout = (onSuccess, redirectTo) => {
  const userId = useUserStore('id');
  const { logout: supportChatLogout } = useSupport();
  const { amplitude } = useGetAmplitude();

  const logout = useCallback(async () => {
    try {
      await supportChatLogout();
      if (window.zE) {
        await window.zE('messenger', 'logoutUser');
      }
      await FETCH_LOGOUT(userId);
      onSuccess?.(userId);
      removeSessionStorageItem(
        SESSION_STORAGE_KEYS.DEPOSIT_LEAVE_POPUP_FOR_SESSION_SHOWN
      );
      removeLocalStorageItem(LOCAL_STORAGE_KEYS.BETSLIP_LS_STORE);
      removeLocalStorageItem(
        LOCAL_STORAGE_KEYS.NOTIFICATION_MANDATORY_DEPOSIT_LIMIT_STATE
      );
      removeLocalStorageItem(LOCAL_STORAGE_KEYS.BONUS_SELECTION_AMOUNT);
      if (amplitude) {
        amplitude.reset();
      }
    } catch {
      // suppress error
    } finally {
      setLocalStorageValue(LOCAL_STORAGE_KEYS.HAS_BEEN_LOGGED_IN, true, {
        expires: 365
      });

      removeSessionStorageItem(
        SESSION_STORAGE_KEYS.LAST_SHOWN_RECOMMENDED_MODAL_TIMESTAMP
      );

      removeSessionStorageItem(
        SESSION_STORAGE_KEYS.IS_SHOWED_DEPOSIT_POPUP_ON_GAME_LAUNCH
      );

      // necessary to get new PHPSESSID
      if (redirectTo) {
        window.location.href = redirectTo;
      } else {
        document.location.reload(true);
      }
    }
  }, [supportChatLogout, userId, onSuccess, amplitude, redirectTo]);

  return { logout };
};
