/* eslint-disable no-underscore-dangle */
import { useEffect } from 'react';
import { matchPath } from 'react-router';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { removeLangFromPathname } from '@namespace/helpers';
import {
  NOTIFICATION_TYPES,
  notificationsActions,
  useNotifications
} from '@namespace/notifications';
import { useSearchParams } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { NotificationPopup } from '../../components/NotificationPopup';
import { useNotificationCenterStore } from '../../store';

const { hideNotification } = notificationsActions;

export const usePopupsNotification = () => {
  const {
    criticalNotifications,
    popupsNotifications,
    isFetchingNotifications
  } = useNotificationCenterStore([
    'criticalNotifications',
    'popupsNotifications',
    'isFetchingNotifications'
  ]);
  const { customNotification } = useNotifications();
  const hasCriticalNotifications = criticalNotifications.length > 0;
  const { routesWithDisabledPopupsNotifications: disabledPaths } =
    useOtherSettings();
  const disabledPathsRaw = Array.isArray(disabledPaths) ? disabledPaths : [];
  const isPopupsAllowed = !disabledPathsRaw?.some((path: string) =>
    matchPath(
      { path, end: false },
      removeLangFromPathname(window.location.pathname) // don't use pathname, because it doesn't have time to update after redirect
    )
  );
  const { sFrame: smarticoFrame } = useSearchParams();
  const { userInfoLoaded } = useUserInfoLoaded();

  useEffect(() => {
    if (popupsNotifications.length && !isEmpty(smarticoFrame)) {
      hideNotification(
        NOTIFICATION_TYPES.NOTIFICATION_CENTER_POPUPS_NOTIFICATION
      );
    }
  }, [popupsNotifications, smarticoFrame]);

  useEffect(() => {
    if (
      !userInfoLoaded ||
      !isEmpty(smarticoFrame) ||
      !isPopupsAllowed ||
      !popupsNotifications.length ||
      isFetchingNotifications ||
      hasCriticalNotifications
    ) {
      return;
    }

    const smarticoClosingTime = window._smarticoClosingTime;
    const showPopup = () => {
      // need to delay popup showing after closing Smartico
      const readyToShow = smarticoClosingTime
        ? Date.now() - smarticoClosingTime >= 1000
        : true;

      if (readyToShow) {
        customNotification({
          NotificationComponent: NotificationPopup,
          timeout: null,
          notificationType:
            NOTIFICATION_TYPES.NOTIFICATION_CENTER_POPUPS_NOTIFICATION,
          notificationProps: { popup: popupsNotifications[0] }
        });
        return true;
      }
      return false;
    };

    if (showPopup()) {
      return;
    }

    const interval = setInterval(() => {
      if (showPopup()) {
        clearInterval(interval);
      }
    }, 300);

    // eslint-disable-next-line consistent-return
    return () => clearInterval(interval);
  }, [
    customNotification,
    hasCriticalNotifications,
    isFetchingNotifications,
    isPopupsAllowed,
    popupsNotifications,
    smarticoFrame,
    userInfoLoaded
  ]);
};
