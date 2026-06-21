import { useState } from 'react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import {
  IN_HOUSE_JACKPOT_ACCEPT_TYPES,
  IN_HOUSE_JACKPOT_TYPES
} from '../../constants';
import { inHouseJackpotsActions } from '../../jackpotsStore';
import { acceptJackpotWin } from '../api';

export const useGetInHouseJackpotNotificationControls = (
  jackpotId: number,
  notificationSettings: {
    acceptType?: string;
    redirectUrl: string;
  },
  jackpotType?: string
) => {
  const { t } = useI18n();
  const { SET_IN_HOUSE_JACKPOT_WIN } = inHouseJackpotsActions;
  const [isRequestProcessing, setIsRequestProcessing] = useState(false);
  const { errorNotification } = useNotifications();
  const { push } = useHistory();

  const handleAccept = async () => {
    try {
      if (
        notificationSettings?.acceptType ===
        IN_HOUSE_JACKPOT_ACCEPT_TYPES.ACCEPT_CLOSE
      ) {
        if (jackpotType === IN_HOUSE_JACKPOT_TYPES.WIN_MESSAGES) {
          SET_IN_HOUSE_JACKPOT_WIN(null);
        }

        return;
      }

      if (
        notificationSettings?.acceptType ===
        IN_HOUSE_JACKPOT_ACCEPT_TYPES.ACCEPT_REDIRECT
      ) {
        push(notificationSettings?.redirectUrl);
        return;
      }

      setIsRequestProcessing(true);
      const { status } = await acceptJackpotWin(jackpotId);

      if (status !== 'success') {
        errorNotification(t('accountingMessages.accounting_error_18'));
      }

      SET_IN_HOUSE_JACKPOT_WIN(null);
      setIsRequestProcessing(false);
    } catch (e) {
      console.error(e);
      setIsRequestProcessing(false);
      errorNotification(t('accountingMessages.accounting_error_18'));
    }
  };

  const handleClose = () => {
    SET_IN_HOUSE_JACKPOT_WIN(null);
  };

  return { handleAccept, handleClose, isRequestProcessing };
};
