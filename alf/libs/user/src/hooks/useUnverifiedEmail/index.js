import { useContext, useEffect } from 'react';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { DEFAULT_NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { useMatchPath } from '@namespace/router';
import { useAccountStatuses } from '../../store';

export const useUnverifiedEmail = () => {
  const { customNotification } = useNotifications();
  const { t } = useI18n();
  const [settings = {}] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = settings;
  const { isShowEmailVerificationNotification = false } = otherSettings;
  const { isEmailVerified } = useAccountStatuses();
  const { confirmEmail } = useGeneralRoutes();

  const { token } = useMatchPath([`${confirmEmail}/:token`]);

  useEffect(() => {
    if (!token && !isEmailVerified && isShowEmailVerificationNotification) {
      customNotification({
        notificationType: DEFAULT_NOTIFICATION_TYPES.INFO,
        notificationProps: {
          message: t('web.unverifiedEmail.notification.info')
        },
        timeout: null
      });
    }
  }, [
    token,
    t,
    isEmailVerified,
    customNotification,
    isShowEmailVerificationNotification
  ]);
};
