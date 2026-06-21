import { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  NOTIFICATION_TYPES,
  notificationsActions
} from '@namespace/notifications';
import { useHideProfileMenuUnderNotifications } from '../../hooks/useHideProfileMenuUnderNotifications';
import {
  notificationCenterActions,
  useNotificationCenterStore
} from '../../store';
import { CriticalNotificationSettings } from '../../types/criticalNotificationSettings';
import { useGetMoreInfoAction } from '../Notification/useGetMoreInfoAction';

import styles from './index.module.css';

const { READ_NOTIFICATION, SKIP_NOTIFICATION } = notificationCenterActions;

const { removeNotification } = notificationsActions;

type CriticalNotificationMessage = {
  settings?: CriticalNotificationSettings;
};

type CriticalNotificationProps = {
  notificationProps?: CriticalNotificationMessage;
};

export const CriticalNotification = ({
  notificationProps
}: CriticalNotificationProps) => {
  const { settings } = notificationProps || {};
  const {
    hideDelay = null,
    withOverlay = true,
    criticalButtonActionType = 'color1',
    criticalButtonIntent = 'primary',
    classNames
  } = settings || {};
  const { t } = useI18n();
  const rootRef = useRef<HTMLElement>(null);
  const criticalNotifications = useNotificationCenterStore(
    'criticalNotifications'
  );

  if (!criticalNotifications.length) {
    removeNotification(
      NOTIFICATION_TYPES.NOTIFICATION_CENTER_CRITICAL_NOTIFICATION
    );
  }

  const [notification] = criticalNotifications;
  const { notificationId, notificationText } = notification || {};
  const moreInfoAction = useGetMoreInfoAction(notification || {});
  const hasMoreInfo = moreInfoAction != null;

  useFixScroll('CriticalNotification', rootRef, true);
  useHideProfileMenuUnderNotifications(!isEmpty(criticalNotifications));

  const {
    wrapperClass = '',
    wrapperCriticalCloseClass = '',
    wrapperCriticalTextClass = '',
    wrapperCriticalButtonClass = ''
  } = classNames || {};

  const onMoreInfoClick = () => {
    READ_NOTIFICATION(notificationId);

    if (moreInfoAction) {
      moreInfoAction();
    }
  };

  const onCloseClick = () => {
    SKIP_NOTIFICATION(notificationId);
  };

  useEffect(() => {
    if (hideDelay) {
      const timeout = setTimeout(() => {
        SKIP_NOTIFICATION(notificationId);
      }, hideDelay);
      return () => clearTimeout(timeout);
    }

    return undefined;
  }, [hideDelay, notificationId]);

  return (
    <>
      {withOverlay && (
        <Box
          data-role="critical-notification-overlay"
          className={styles.overlay}
          onClick={onCloseClick}
        />
      )}
      <Box
        data-role="critical-notification"
        direction="column"
        gap="m"
        className={clsx([styles.root, wrapperClass])}
        ref={rootRef}
      >
        <AText
          data-role="critical-notification-text"
          breed="R"
          size="l"
          color="txt_color_1"
          align="center"
          className={wrapperCriticalTextClass}
        >
          {notificationText}
        </AText>
        {hasMoreInfo && (
          <Button
            actionType={criticalButtonActionType}
            intent={criticalButtonIntent}
            className={wrapperCriticalButtonClass}
            data-role="critical-notification-button"
            onClick={onMoreInfoClick}
          >
            {t('web.notifications.critical.read.btn')}
          </Button>
        )}
        <Box
          className={clsx(styles.close, wrapperCriticalCloseClass)}
          padding="s"
        >
          <Icon
            data-role="critical-notification-close"
            size="s"
            name="icons/general/action/close"
            color="txt_color_7"
            onClick={onCloseClick}
          />
        </Box>
      </Box>
    </>
  );
};
