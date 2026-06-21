import { useCallback, useState } from 'react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { bonusesActions } from '../../store';

const { FETCH_JACKPOT_WINS } = bonusesActions;

export const useJackpotsBonusesFetchCallback = () => {
  const { t } = useI18n();
  const [isFetching, setIsFetching] = useState(false);
  const { errorNotification } = useNotifications();

  const loadJackpotsWins = useCallback(async () => {
    setIsFetching(true);
    try {
      await FETCH_JACKPOT_WINS();
    } catch {
      errorNotification(t(`accountingMessages.accounting_error_6`));
    } finally {
      setIsFetching(false);
    }
  }, [t, errorNotification]);

  return {
    loadJackpotsWins,
    isFetching
  };
};
