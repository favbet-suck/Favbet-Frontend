import { useCallback } from 'react';
import { useResponsibleGamblingV2 } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { getTimeDuration, roundTime, toMinutes } from '../../../../utils';

export const useNotificationMessage = ({
  hideRealityCheckNotificationPeriod,
  isShowReport
}) => {
  const { f } = useI18n();
  const getCurrencySymbol = useGetCurrencySymbol();
  const { isResponsibleGamblingV2 } = useResponsibleGamblingV2();

  const create = useCallback(
    (data) => {
      const { from_ts: loggedFrom, total, win, bets, currency, period } = data;
      const currencySymbol = getCurrencySymbol(currency);
      const duration = getTimeDuration(loggedFrom, f);
      const body = isResponsibleGamblingV2
        ? [
            'web.responsiblegambling.v2.realitycheck.limit.reached',
            [roundTime(duration.hours)]
          ]
        : [
            'responsibleGambling.realityCheckReport',
            [
              roundTime(duration.hours),
              roundTime(duration.minutes),
              ...(isShowReport ? [total, win, bets, currencySymbol] : [])
            ]
          ];

      const notificationMessage = { body };

      if (!hideRealityCheckNotificationPeriod && !isResponsibleGamblingV2) {
        const title = [
          'responsibleGambling.realityCheck.Report.sessionDuration',
          [[toMinutes(period)]]
        ];

        notificationMessage.title = title;
      }

      return notificationMessage;
    },
    [
      getCurrencySymbol,
      f,
      isShowReport,
      hideRealityCheckNotificationPeriod,
      isResponsibleGamblingV2
    ]
  );

  return { create };
};
