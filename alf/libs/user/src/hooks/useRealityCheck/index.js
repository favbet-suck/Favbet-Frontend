import { useCallback, useContext, useEffect } from 'react';
import {
  SiteSettingsContext,
  useGeneralRoutes,
  useResponsibleGamblingV2
} from '@namespace/cms';
import { stringifySearchParams } from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { useHistory, useSearchParams } from '@namespace/router';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { useNotificationMessage } from './hooks/makeNotificationMessage';

export const useRealityCheck = () => {
  const { customNotification } = useNotifications();
  const [settings] = useContext(SiteSettingsContext);
  const { responsibleGambling = {} } = settings || {};
  const {
    isRealityCheck,
    isShowReport,
    hideRealityCheckNotificationPeriod = false,
    realityCheckPageUrl
  } = responsibleGambling;
  const { home } = useGeneralRoutes();
  const { replace } = useHistory();
  const { pathname = [] } = useLocation();
  const { redirectUrl } = useSearchParams();
  const { search } = useLocation();
  const { f } = useI18n();

  const { isResponsibleGamblingV2 } = useResponsibleGamblingV2();

  const notificationMessage = useNotificationMessage({
    hideRealityCheckNotificationPeriod,
    isShowReport
  });

  const callback = useCallback(
    ({ data }) => {
      const { from_ts: loggedFrom, total, win, bets, currency } = data;
      const duration = f
        .getDateTime({ date: loggedFrom })
        .diffNow(['minutes', 'hours']);

      const realityCheckPreparedData = {
        hours: Math.round(Math.abs(duration.hours)),
        minutes: Math.round(Math.abs(duration.minutes)),
        ...(isShowReport ? { total, win, bets, currency } : {})
      };

      if (realityCheckPageUrl) {
        const queryParams = stringifySearchParams({
          ...realityCheckPreparedData,
          redirectUrl:
            pathname === `${realityCheckPageUrl}/`
              ? redirectUrl || home
              : `${pathname}${search}`
        });
        replace(`${realityCheckPageUrl}?${queryParams}`);
      } else {
        customNotification({
          notificationProps: notificationMessage.create(data),
          notificationType: NOTIFICATION_TYPES.REALITYCHECK,
          timeout: null
        });
      }
    },
    [customNotification, notificationMessage, pathname]
  );

  useEffect(() => {
    if (isRealityCheck || isResponsibleGamblingV2) {
      socketSubscribe({
        name: 'responsible_gambling_report',
        types: ['responsible_gambling_report'],
        callback
      });
    }
    return () => socketUnsubscribe('responsible_gambling_report');
  }, [isRealityCheck, isResponsibleGamblingV2, callback]);
};
