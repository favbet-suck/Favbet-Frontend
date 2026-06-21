import { useEffect, useState } from 'react';
import { range } from 'ramda';
import { useGeneralRoutes } from '@namespace/cms';
import {
  getSessionStorageValue,
  removeSessionStorageItem
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { useBetsCount, useBetslipStore } from '../../store';

export const useBetSlipCatchAfterShareBet = () => {
  const [betSlipCatch, setBetSlipCatch] = useState(false);
  const shareBetOutcomesCount = getSessionStorageValue('ShareBetOutcomesCount');
  const { preMatchEvent } = useGeneralRoutes();
  const { replace } = useHistory();
  const betsCount = useBetsCount();
  const { isLoaded, isProcessing } = useBetslipStore([
    'isLoaded',
    'isProcessing'
  ]);
  const { infoNotification } = useNotifications();
  const { t } = useI18n();

  useEffect(() => {
    // custom betSlip catch for redirecting to empty event page if after ShareBet link betSlip is empty
    if (shareBetOutcomesCount > 0) {
      let timeoutId;

      const handleTimeout = () => {
        if (betsCount === 0) {
          infoNotification(t('web.sharebet.notification.notfound'));
        }
        removeSessionStorageItem('ShareBetOutcomesCount');
        socketUnsubscribe('betslip-catch');
      };

      socketSubscribe({
        name: 'betslip-catch',
        types: range(0, 7).map((idx) => (idx ? `betslip_${idx}` : 'betslip')),
        callback: () => {
          setBetSlipCatch(true);
        }
      });

      if (betSlipCatch) {
        timeoutId = setTimeout(handleTimeout, 1500);
      }

      return () => {
        clearTimeout(timeoutId);
      };
    }

    return () => {
      socketUnsubscribe('betslip-catch');
    };
  }, [
    shareBetOutcomesCount,
    betSlipCatch,
    betsCount,
    isLoaded,
    isProcessing,
    replace,
    preMatchEvent,
    t,
    infoNotification
  ]);
};
