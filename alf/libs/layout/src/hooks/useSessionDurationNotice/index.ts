import { useContext, useEffect, useState } from 'react';
import { DateTime } from 'luxon';
import { SiteSettingsContext } from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { useInterval } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { useUserStore } from '@namespace/user/src/store';
import getHours from './utils/getHours';
import getNextTime from './utils/getNextTime';
import isAfterNextTime from './utils/isAfterNextTime';
import plusMinutes from './utils/plusMinutes';

export const useSessionDurationNotice = () => {
  const { t } = useI18n();
  const { customNotification } = useNotifications();

  const authTs = useUserStore('authTs');
  const [settings] = useContext<[SiteSettings]>(SiteSettingsContext);
  const { responsibleGambling = {} } = settings || {};
  const { sessionNoticeDuration = null } = responsibleGambling;
  const [nextTime, setNextTime] = useState<DateTime | null>(null);
  useEffect(() => {
    if (authTs && sessionNoticeDuration) {
      const dateTime = getNextTime(authTs, sessionNoticeDuration);
      setNextTime(dateTime);
    }
  }, [authTs, sessionNoticeDuration]);

  useInterval(
    () => {
      if (nextTime && isAfterNextTime(nextTime)) {
        const hours = getHours(authTs);
        const message = t('responsibleGambling.sessionDurationNotice', [hours]);

        customNotification({
          notificationType: NOTIFICATION_TYPES.SESSION_DURATION_NOTICE,
          timeout: 10000,
          notificationProps: {
            message
          }
        });
        setNextTime(plusMinutes(nextTime, sessionNoticeDuration));
      }
    },
    nextTime ? 1000 : null
  );
};
