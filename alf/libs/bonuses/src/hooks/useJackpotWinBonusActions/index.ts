import { useCallback, useMemo, useState } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { acceptJackpotWin } from '@namespace/games/src/hooks/api/acceptJackpotWin';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useUserStore } from '@namespace/user/src/store';
import { NormalizedJackpotBonusType } from '../../types';

export const useJackpotWinBonusActions = (
  bonus: NormalizedJackpotBonusType,
  onAccept?: () => void
) => {
  const { bonusId } = bonus;
  const { t, f } = useI18n();
  const [isRequestProcessing, setIsRequestProcessing] = useState(false);
  const { errorNotification } = useNotifications();

  const DATE_FORMATS_TYPES = f.getFormats();
  const registrationDate = useUserStore('registrationDate');
  const logAmplitude = useLogAmplitude();

  const analyticParams = useMemo(() => {
    const formattedRegistrationDate = f
      .getDateTime({ date: registrationDate?.replace('Z', '') })
      .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);

    return {
      bonus_option: 'jackpot',
      registration_date: formattedRegistrationDate
    };
  }, [DATE_FORMATS_TYPES.API_WITH_TIME, f, registrationDate]);

  const handleClick = useCallback(async () => {
    try {
      setIsRequestProcessing(true);
      await acceptJackpotWin(bonusId);
    } catch {
      errorNotification(t('accountingMessages.accounting_error_18'));
    } finally {
      setIsRequestProcessing(false);
      logAmplitude({
        actionName: LOG_ACTIONS.BONUS_ACCEPT_CLICK,
        attributes: analyticParams
      });
      if (onAccept) {
        onAccept();
      }
    }
  }, [bonusId, onAccept, logAmplitude, analyticParams, errorNotification, t]);

  return {
    handleClick,
    isRequestProcessing
  };
};
