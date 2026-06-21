import { useCookieManagementEnabled, useOtherSettings } from '@namespace/cms';
import { useCookieManagementStore } from '../../store';

export const useActiveCookieManagementNotification = (): boolean => {
  const { customizeCookie, cookieManagementType } = useCookieManagementStore();

  const { cookieManagement = {} } = useOtherSettings();
  const cookieManagementEnabled = useCookieManagementEnabled();
  const { isNotificationCookieManagement = true, isCookieBotEnabled = false } =
    cookieManagement;

  return (
    !isCookieBotEnabled &&
    !customizeCookie &&
    !cookieManagementType &&
    cookieManagementEnabled &&
    isNotificationCookieManagement
  );
};
