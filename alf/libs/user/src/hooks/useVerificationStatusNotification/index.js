import { useEffect, useMemo, useState } from 'react';
import { isEmpty, isUndefined } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useUserSettings } from '@namespace/common';
import { usePrevious } from '@namespace/helpers';
import { NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import {
  notificationsActions,
  useNotificationsStore
} from '@namespace/notifications/src/store';
import { useMatchPath } from '@namespace/router';
import { useStatuses, useUserOptions } from '../../store';
import { getNotificationType } from './utils/getNotificationType';

const VERIFICATION_NOTIFICATION_TYPES = [
  NOTIFICATION_TYPES.UNVERIFIED_USER,
  NOTIFICATION_TYPES.NOT_VERIFIED_USER,
  NOTIFICATION_TYPES.VERIFIED_USER,
  NOTIFICATION_TYPES.ADDITIONAL_INFORMATION_OTHER_VERIFICATION,
  NOTIFICATION_TYPES.ADDITIONAL_INFORMATION_UPLOAD_VERIFICATION,
  NOTIFICATION_TYPES.PASSPORT_VERIFICATION,
  NOTIFICATION_TYPES.REPEATED_VERIFICATION_REQUIRED,
  NOTIFICATION_TYPES.ADDITIONAL_INFO_REQUESTED
];

const { removeNotification, hideNotification, showNotification } =
  notificationsActions;

export { getNotificationType };

const INIT_NOTIFICATIONS_BLOCK_LIST = [NOTIFICATION_TYPES.VERIFIED_USER];

export const useVerificationStatusNotification = () => {
  const { customNotification } = useNotifications();
  const {
    isVerificationBeforeLimitFlow = false,
    isShowVerificationNotification = false
  } = useOtherSettings();
  const accountStatuses = useStatuses();
  const { uploadAdditionalInfoDocTypes } = useUserOptions([
    'uploadAdditionalInfoDocTypes'
  ]);

  const notificationType = getNotificationType({
    accountStatuses,
    uploadAdditionalInfoDocTypes
  });
  const prevNotificationType = usePrevious(notificationType);

  const notifications = useNotificationsStore('notifications');
  const [shownNotifications, setShownNotifications] = useState(new Set());

  const {
    routesWithHiddenVerificationToast,
    allowedStatusNotificationTypesForVerificationToast = []
  } = useUserSettings();
  const matchPath = useMatchPath(routesWithHiddenVerificationToast, {
    isReturnFullMatch: true
  });

  const shouldHideOnThisPage = useMemo(() => !isEmpty(matchPath), [matchPath]);

  const activeVerificationNotifications = useMemo(
    () =>
      notifications
        .filter((item) =>
          VERIFICATION_NOTIFICATION_TYPES.includes(item.notificationType)
        )
        .map((item) => item.notificationType),
    [notifications]
  );

  useEffect(() => {
    if (!isShowVerificationNotification) {
      return;
    }

    const isTypeChanged =
      notificationType !== prevNotificationType &&
      !isUndefined(prevNotificationType);

    if (isTypeChanged) {
      removeNotification(prevNotificationType);
    }

    const isAlreadyShown = shownNotifications.has(notificationType);

    if (notificationType) {
      const shouldShowNotification =
        !isAlreadyShown &&
        (isTypeChanged ||
          !INIT_NOTIFICATIONS_BLOCK_LIST.includes(notificationType));

      if (shouldShowNotification) {
        // this hook will be removed when notification priorities appear. so it was just a kostil for ua13
        const isVerificationNotification =
          notificationType === NOTIFICATION_TYPES.VERIFIED_USER;

        const needsHighPriority =
          isVerificationBeforeLimitFlow && isVerificationNotification;

        customNotification({
          notificationType,
          timeout: null,
          isShown: !shouldHideOnThisPage,
          ...(needsHighPriority ? { priority: 2 } : {})
        });

        setShownNotifications((prev) => new Set(prev).add(notificationType));
      }
    }
  }, [
    notificationType,
    customNotification,
    prevNotificationType,
    shownNotifications
  ]);

  useEffect(() => {
    const filteredActiveVerificationNotifications =
      activeVerificationNotifications.filter(
        (item) =>
          !allowedStatusNotificationTypesForVerificationToast.includes(item)
      );

    if (shouldHideOnThisPage) {
      filteredActiveVerificationNotifications.forEach((item) => {
        hideNotification(item);
      });
    } else {
      filteredActiveVerificationNotifications.forEach((item) => {
        showNotification(item);
      });
    }
  }, [shouldHideOnThisPage, activeVerificationNotifications.join(',')]);
};
