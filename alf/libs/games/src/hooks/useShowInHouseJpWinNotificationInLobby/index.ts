import { useEffect } from 'react';
import { useGetInHouseJackpotSettings } from '@namespace/cms';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { InHouseJackpotWinNotification } from '../../common/InHouseJackpotWinNotification';
import { inHouseJackpotsActions, useGetJackpotWin } from '../../jackpotsStore';

// show in case if user has closed the game but jackpot win was triggered

export const useShowInHouseJpWinNotificationInLobby = (
  showInhouseJackpot?: boolean
) => {
  const { SET_IN_HOUSE_JACKPOT_WIN } = inHouseJackpotsActions;

  const jackpotWin = useGetJackpotWin();
  const { customNotification } = useNotifications();
  const { winNotification = {} } = useGetInHouseJackpotSettings();

  useEffect(() => {
    if (
      !jackpotWin ||
      !showInhouseJackpot ||
      !winNotification?.isShowOnCasino
    ) {
      return;
    }

    customNotification({
      NotificationComponent: InHouseJackpotWinNotification,
      timeout: null,
      notificationProps: {
        amount: jackpotWin.userAmount,
        currency: jackpotWin.userCurrency,
        jackpotId: jackpotWin.jackpotId,
        walletType: jackpotWin.walletType,
        jackpotType: jackpotWin.jackpotType
      },
      notificationType: NOTIFICATION_TYPES.IN_HOUSE_JACKPOT_WIN
    });
    SET_IN_HOUSE_JACKPOT_WIN(null);
  }, [
    jackpotWin,
    showInhouseJackpot,
    customNotification,
    SET_IN_HOUSE_JACKPOT_WIN,
    winNotification?.isShowOnCasino
  ]);
};
