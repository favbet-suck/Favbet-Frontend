import { useCallback, useState } from 'react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { bonusesActions } from '../../store';

const { FETCH_CRM_BONUS_DETAILS } = bonusesActions;

export const useCrmBonusDetailsFetchCallback = (
  bonusId: string,
  bonusType: 'casino' | 'bonus' | 'riskfree',
  bonusListUrl: string,
  specificBonusData: { bonusCurrency?: string } = {}
) => {
  const [isFetchingDetails, setIsFetchingDetails] = useState(false);
  const { language, timezone, t } = useI18n();
  const { errorNotification } = useNotifications();
  const { push } = useHistory();

  const returnToBonusList = useCallback(
    () => push(bonusListUrl),
    [bonusListUrl, push]
  );

  const loadBonusDetails = useCallback(() => {
    setIsFetchingDetails(true);
    FETCH_CRM_BONUS_DETAILS({
      bonusType,
      bonusData: {
        bonus_id: bonusId,
        lang: language,
        time_zone: timezone,
        ...specificBonusData
      },
      noDataCallback: returnToBonusList
    })
      .catch(() =>
        errorNotification(t(`accountingMessages.accounting_error_6`))
      )
      .finally(() => setIsFetchingDetails(false));
  }, [
    bonusType,
    bonusId,
    language,
    timezone,
    returnToBonusList,
    errorNotification,
    t
  ]);

  return { isFetchingDetails, loadBonusDetails };
};
