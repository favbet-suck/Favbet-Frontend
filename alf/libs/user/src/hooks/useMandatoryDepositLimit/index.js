import { useEffect, useMemo, useState } from 'react';
import { matchPath } from 'react-router';
import { isNull } from 'lodash-es';
// eslint-disable-next-line @alf/loop-deps
import { useStatuses } from '@namespace/account/src/hooks/useStatuses';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import {
  getLocalStorageValue,
  getSessionStorageValue,
  LOCAL_STORAGE_KEYS,
  SESSION_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import {
  notificationsActions,
  useNotificationsStore
} from '@namespace/notifications/src/store';
import { useMatchPaths, useSearchParams } from '@namespace/router';
import { isHigher } from './isHigher';
import { isNotificationRequired } from './isNotificationRequired';
import { isSectionChangedSinceMount } from './isSectionChangedSinceMount';

const { removeNotification } = notificationsActions;

export const NOTIFICATION_STATUS = {
  OPENED: 'opened',
  CLOSED: 'closed',
  UNINITIALIZED: 'unitialized',
  HIDDEN_FOR_A_WHILE: 'hidden-for-a-while'
};

export const useMandatoryDepositLimit = () => {
  const [isNotificationBeenShown, setIsNotificationBeenShown] = useState(false);
  const [mountedOnSection, setMountedOnSection] = useState(null);
  const [isClosedOnCurrentInstance, setIsClosedOnCurrentInstance] =
    useState(false);
  const {
    isNeedSetupDepositLimitCheck = false,
    isVerificationBeforeLimitFlow = false,
    isMandatoryPopupClosingOnPageChange = true,
    notifications = {},
    routesWithHiddenLimitToast = []
  } = useOtherSettings();

  const { notificationsTypesByPriorities = [] } = notifications;
  const {
    isNeedSetupLimits,
    isPassportVerifiedByRisk,
    isAdditionalInformationRequired,
    isPassportInVerification,
    repeatedVerificationRequired
  } = useStatuses();

  const { pathname } = useLocation();
  const {
    mandatoryLimit,
    gamingActivity,
    login,
    mandatoryLimitGame,
    changeBlockedEmail,
    changeBlockedEmailPending,
    confirmEmailChange
  } = useGeneralRoutes();
  const { customNotification } = useNotifications();
  const allNotifications = useNotificationsStore('notifications');

  const { popup } = useSearchParams();

  const pagesRequiringNotificationHiding = useMemo(
    () =>
      [
        mandatoryLimit,
        gamingActivity,
        login,
        changeBlockedEmail,
        changeBlockedEmailPending,
        confirmEmailChange
      ].filter(Boolean),
    [
      mandatoryLimit,
      gamingActivity,
      login,
      changeBlockedEmail,
      changeBlockedEmailPending,
      confirmEmailChange
    ]
  );

  const pagesRequiringNotificationClosure = useMemo(
    () => [mandatoryLimitGame].filter(Boolean),
    [mandatoryLimitGame]
  );

  const shouldShowNotification = useMemo(() => {
    if (!(isNeedSetupDepositLimitCheck || isVerificationBeforeLimitFlow)) {
      return false;
    }

    const isVerificationRequired = isHigher(
      notificationsTypesByPriorities,
      'UNVERIFIED_USER',
      'MANDATORY_DEPOSIT_LIMIT'
    );

    return isNotificationRequired({
      isVerificationRequired,
      isNeedSetupLimits,
      isPassportVerifiedByRisk,
      isAdditionalInformationRequired,
      isPassportInVerification
    });
  }, [
    isAdditionalInformationRequired,
    isNeedSetupDepositLimitCheck,
    isNeedSetupLimits,
    isPassportInVerification,
    isPassportVerifiedByRisk,
    notificationsTypesByPriorities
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

    if (
      (isSkipCheck || isVerificationRequired) &&
      !isMandatoryPopupClosingOnPageChange &&
      isPathAllowedForShowToast
    ) {
      return;
    }

    const { status, prevSection } = getLocalStorageValue(
      LOCAL_STORAGE_KEYS.NOTIFICATION_MANDATORY_DEPOSIT_LIMIT_STATE,
      {
        status: NOTIFICATION_STATUS.UNINITIALIZED
      }
    );

    const isMountedOnCurrentInstanse = !isNull(mountedOnSection);

    if (
      (((status === NOTIFICATION_STATUS.CLOSED &&
        !isMountedOnCurrentInstanse) ||
        isClosedOnCurrentInstance) &&
        isMandatoryPopupClosingOnPageChange) ||
      !isPathAllowedForShowToast
    ) {
      if (!isPathAllowedForShowToast) {
        setIsNotificationBeenShown(false); // reset to show on pages without "routesWithHiddenLimitToast"
        setLocalStorageValue(
          LOCAL_STORAGE_KEYS.NOTIFICATION_MANDATORY_DEPOSIT_LIMIT_STATE,
          {
            status: NOTIFICATION_STATUS.HIDDEN_FOR_A_WHILE
          }
        );
      }

      removeNotification(NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT);

      return;
    }

    const prevPathname = getSessionStorageValue(
      SESSION_STORAGE_KEYS.PREV_PATHNAME,
      ''
    );

    const isNotificationHiddenOnPrevPage =
      pagesRequiringNotificationHiding.some((i) =>
        matchPath({ path: i }, prevPathname)
      );

    const shouldOpenNotification = !pagesRequiringNotificationHiding.some((i) =>
      matchPath({ path: i }, pathname)
    );

    const currentSection = pathname.split('/')[1];

    const isNewAppInstance =
      status === NOTIFICATION_STATUS.OPENED && isNull(mountedOnSection);

    const isSectionChanged = isSectionChangedSinceMount({
      currentSection,
      mountedOnSection: isNewAppInstance ? prevSection : mountedOnSection,
      isNotificationHiddenOnPrevPage
    });
    const isUserOnNotificationClosurePage =
      pagesRequiringNotificationClosure.some((page) =>
        matchPath({ path: page }, pathname)
      );
    const isUserOnShowGamePage = pathname.includes('/show-game/');

    if (
      !shouldShowNotification ||
      (isMandatoryPopupClosingOnPageChange &&
        (isSectionChanged ||
          isUserOnNotificationClosurePage ||
          isUserOnShowGamePage))
    ) {
      if (
        allNotifications.some(
          (notification) =>
            notification.notificationType ===
            NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT
        )
      ) {
        removeNotification(NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT);
      }

      if (
        isNewAppInstance ||
        allNotifications.some(
          (notification) =>
            notification.notificationType ===
            NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT
        )
      ) {
        setLocalStorageValue(
          LOCAL_STORAGE_KEYS.NOTIFICATION_MANDATORY_DEPOSIT_LIMIT_STATE,
          {
            status: NOTIFICATION_STATUS.CLOSED
          }
        );

        if (!isNewAppInstance) {
          setIsClosedOnCurrentInstance(true);
        }
      }
      return;
    }

    if (
      status !== NOTIFICATION_STATUS.HIDDEN_FOR_A_WHILE &&
      status === NOTIFICATION_STATUS.OPENED &&
      !isNotificationHiddenOnPrevPage &&
      !isNewAppInstance
    ) {
      return;
    }

    if (!shouldOpenNotification || popup) {
      return;
    }

    customNotification({
      notificationType: NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT,
      timeout: null
    });

    setMountedOnSection(currentSection);
    setLocalStorageValue(
      LOCAL_STORAGE_KEYS.NOTIFICATION_MANDATORY_DEPOSIT_LIMIT_STATE,
      {
        status: NOTIFICATION_STATUS.OPENED,
        prevSection: currentSection
      }
    );
    setIsNotificationBeenShown(true);
  }, [
    isPathAllowedForShowToast,
    customNotification,
    isNeedSetupDepositLimitCheck,
    mountedOnSection,
    pathname,
    popup,
    shouldShowNotification,
    pagesRequiringNotificationHiding,
    pagesRequiringNotificationClosure,
    isVerificationBeforeLimitFlow,
    isMandatoryPopupClosingOnPageChange
  ]);
};
