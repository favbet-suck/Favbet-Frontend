import { forwardRef } from 'react';
import clsx from 'clsx';
import { not } from 'ramda';
import { Box } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import {
  notificationCenterActions,
  useNotificationCenterStore
} from '../../store';

import styles from './index.module.css';

const { SET_IS_NOTIFICATIONS_LIST_OPENED } = notificationCenterActions;

type Props = {
  active?: boolean;
  bellIconSrc?: string;
  bellIconSize?: string;
  bellIconCounterSize?: string;
  counterIconSrc?: string;
  classNames?: {
    iconActiveClass?: string;
    iconWrapperClass?: string;
    bellIconCounterClass?: string;
  };
};

export const BellNotificationIcon = forwardRef<HTMLElement, Props>(
  (
    {
      active,
      bellIconSrc,
      bellIconSize,
      bellIconCounterSize,
      counterIconSrc,
      classNames
    }: Props,
    ref
  ) => {
    const hasNotifications = useNotificationCenterStore('hasNotifications');

    const {
      iconActiveClass = '',
      iconWrapperClass = '',
      bellIconCounterClass = ''
    } = classNames || {};

    return (
      <Box
        ref={ref}
        data-role={`notification-center-bell${hasNotifications ? '-has-notifications' : ''}`}
        onClick={() => SET_IS_NOTIFICATIONS_LIST_OPENED(not)}
        className={clsx(styles.root, iconWrapperClass, {
          [iconActiveClass]: active
        })}
      >
        {bellIconSrc ? (
          <img src={bellIconSrc} alt="" />
        ) : (
          <Icon
            size={bellIconSize || 'l'}
            name="icons/general/state/notification-bell"
            color="notification_icon"
          />
        )}
        {hasNotifications && (
          <>
            {counterIconSrc ? (
              <img
                src={counterIconSrc}
                alt="new notifications"
                className={styles.hasNotifications}
              />
            ) : (
              <Icon
                size={bellIconCounterSize || 'l'}
                name="icons/index/counter-general"
                color="accent_color_3"
                className={clsx([
                  styles.hasNotifications,
                  bellIconCounterClass
                ])}
              />
            )}
          </>
        )}
      </Box>
    );
  }
);
