import { useEffect, useMemo, useState } from 'react';
import { useStatuses } from '@namespace/account/src/hooks/useStatuses';
import { useOtherSettings } from '@namespace/cms';
import { useLocation } from '@namespace/i18n';
import { NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import {
  notificationsActions,
  useNotificationsStore
} from '@namespace/notifications/src/store';
import { useMatchPaths, useSearchParams } from '@namespace/router';

const { removeNotification } = notificationsActions;

const useMandatoryDepositLimit = () => {
  const [isNotificationBeenShown, setIsNotificationBeenShown] = useState(false);
  const {
    isNeedSetupDepositLimitCheck = false,
    isVerificationBeforeLimitFlow = false,
    routesWithHiddenLimitToast = []
  } = useOtherSettings();

  const {
    isNeedSetupLimits,
    isPassportVerifiedByRisk,
    repeatedVerificationRequired
  } = useStatuses({ isRepeatedSensitive: true });

  const { pathname } = useLocation();
  const { customNotification } = useNotifications();
  const allNotifications = useNotificationsStore('notifications');

  const { popup } = useSearchParams();

  const shouldShowNotification = useMemo(() => {
    if (!(isNeedSetupDepositLimitCheck || isVerificationBeforeLimitFlow)) {
      return false;
    }

    if (!isNeedSetupLimits || isNotificationBeenShown) {
      return false;
    }

    return true;
  }, [
    isNeedSetupDepositLimitCheck,
    isNeedSetupLimits,
    isVerificationBeforeLimitFlow,
    isNotificationBeenShown
  ]);

  const isPathAllowedForShowToast = !useMatchPaths(routesWithHiddenLimitToast, {
    end: false
  });

  useEffect(() => {
    const isSkipCheck =
      !isNeedSetupDepositLimitCheck &&
      (!isVerificationBeforeLimitFlow || isNotificationBeenShown);

    const isVerificationRequired =
      isVerificationBeforeLimitFlow &&
      (!isPassportVerifiedByRisk || repeatedVerificationRequired);

    if ((isSkipCheck || isVerificationRequired) && isPathAllowedForShowToast) {
      return;
    }

    const hasNotification = allNotifications.some(
      (n) => n.notificationType === NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT
    );

    if (!isPathAllowedForShowToast || !shouldShowNotification) {
      if (!isPathAllowedForShowToast && hasNotification) {
        // Reset flag when user navigates to a hidden(routesWithHiddenLimitToast) page while notification is still active.
        // This allows the notification to reappear when user returns to allowed pages.
        // If user manually closed the notification, it won't be in store anymore,
        // so flag won't be reset and notification won't show again.
        setIsNotificationBeenShown(false);
      }
      if (hasNotification) {
        removeNotification(NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT);
      }
      return;
    }

    customNotification({
      notificationType: NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT,
      timeout: null,
      isShown: !popup
    });

    setIsNotificationBeenShown(true);
  }, [
    isPathAllowedForShowToast,
    customNotification,
    isNeedSetupDepositLimitCheck,
    pathname,
    popup,
    shouldShowNotification,
    isVerificationBeforeLimitFlow,
    isNotificationBeenShown,
    isPassportVerifiedByRisk,
    repeatedVerificationRequired,
    allNotifications
  ]);
};

export default useMandatoryDepositLimit;
