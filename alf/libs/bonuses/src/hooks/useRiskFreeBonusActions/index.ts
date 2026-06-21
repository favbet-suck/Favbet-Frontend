import { MouseEvent, useCallback, useMemo, useState } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n, useLocation } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';
import { accept } from '../../api/acceptBonus';
import { bonusTab } from '../../constants';
import { NormalizedCrmRiskFreeBonusType } from '../../types';

export const useRiskFreeBonusActions = (
  bonus: NormalizedCrmRiskFreeBonusType,
  onAccept?: () => void
) => {
  const [isRequestProcessing, setIsRequestProcessing] = useState(false);
  const { bonusId, currency, isActivation, isActive, bonusModelId } = bonus;
  const { t, language, timezone, f } = useI18n();
  const { push } = useHistory();
  const { errorNotification, successNotification } = useNotifications();
  const { pathname } = useLocation();
  const { riskFreeBonusDetails, liveSportAll, promosBonusesActive } =
    useGeneralRoutes();

  const DATE_FORMATS_TYPES = f.getFormats();
  const registrationDate = useUserStore('registrationDate');
  const logAmplitude = useLogAmplitude();

  const analyticParams = useMemo(() => {
    const formattedRegistrationDate = f
      .getDateTime({ date: registrationDate?.replace('Z', '') })
      .toFormat(DATE_FORMATS_TYPES.API_WITH_TIME);

    return {
      bonus_option: 'riskfree',
      bonus_template_id: bonusModelId,
      bonus_source: 'crm',
      registration_date: formattedRegistrationDate,
      entry_point: pathname.includes(promosBonusesActive)
        ? 'promotions_bonuses_active'
        : 'profile'
    };
  }, [
    DATE_FORMATS_TYPES.API_WITH_TIME,
    bonusModelId,
    f,
    pathname,
    promosBonusesActive,
    registrationDate
  ]);

  const handleClick = useCallback(
    async (event: MouseEvent) => {
      event.stopPropagation();
      if (isActive) {
        push(liveSportAll);
      } else {
        setIsRequestProcessing(true);
        try {
          const message = await accept(
            {
              bonus_id: bonusId,
              lang: language,
              time_zone: timezone
            },
            bonusTab.riskFree
          );
          setIsRequestProcessing(false);
          successNotification(t(message));
          if (onAccept) {
            onAccept();
          }
          logAmplitude({
            actionName: LOG_ACTIONS.BONUS_ACCEPT_CLICK,
            attributes: analyticParams
          });
        } catch (e) {
          setIsRequestProcessing(false);
          let messageKey = 'accountingMessages.accounting_error_6';

          if (e instanceof Error && e.message) {
            messageKey = e.message;
          }

          errorNotification(t(messageKey));
        }
      }
    },
    [
      isActive,
      push,
      liveSportAll,
      bonusId,
      language,
      timezone,
      successNotification,
      t,
      onAccept,
      logAmplitude,
      analyticParams,
      errorNotification,
      currency
    ]
  );

  const openDetails = useCallback(
    () =>
      !(isRequestProcessing || isActivation)
        ? push(`${riskFreeBonusDetails}/${bonusId}`)
        : null,
    [isRequestProcessing, isActivation, push, riskFreeBonusDetails, bonusId]
  );

  return {
    handleClick,
    openDetails,
    isRequestProcessing
  };
};
