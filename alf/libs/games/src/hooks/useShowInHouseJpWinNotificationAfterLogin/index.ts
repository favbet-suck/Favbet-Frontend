import { useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { jackpotWinsStates } from '@namespace/bonuses/src/constants';
import { useGetInHouseJackpotSettings } from '@namespace/cms';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { InHouseJackpotWinNotification } from '../../common/InHouseJackpotWinNotification';
import { getJackpotWins } from '../api';

export const useShowInHouseJpWinNotificationAfterLogin = (
  isShowAfterLoginNotifications: boolean
) => {
  const { winNotification = {} } = useGetInHouseJackpotSettings();

  const isShowAfterLogin =
    isShowAfterLoginNotifications && winNotification.isShowAfterLogin;

  const { customNotification } = useNotifications();
  const [isLogicCompleted, setIsLogicCompleted] = useState(false);

  useEffect(() => {
    if (!isShowAfterLogin || isLogicCompleted) {
      return;
    }

    (async () => {
      try {
        const { status, data } = await getJackpotWins({
          statuses: [jackpotWinsStates.AVAILABLE]
        });

        if (status !== 'success' || isEmpty(data.items)) {
          setIsLogicCompleted(true);
          return;
        }

        const [lastWonJackpot] = data.items;

        customNotification({
          NotificationComponent: InHouseJackpotWinNotification,
          timeout: null,
          notificationProps: {
            amount: lastWonJackpot.userAmount,
            currency: lastWonJackpot.userCurrency,
            jackpotId: lastWonJackpot.id,
            walletType: lastWonJackpot.walletType,
            jackpotType: lastWonJackpot.jackpotType
          },
          notificationType: NOTIFICATION_TYPES.IN_HOUSE_JACKPOT_WIN
        });

        setIsLogicCompleted(true);
      } catch (e) {
        console.error(e);
        setIsLogicCompleted(true);
      }
    })();
  }, [customNotification, isLogicCompleted, isShowAfterLogin]);

  return isLogicCompleted;
};
