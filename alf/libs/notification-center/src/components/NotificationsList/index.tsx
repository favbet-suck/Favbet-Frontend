import { ReactNode, RefObject, useEffect, useRef } from 'react';
import clsx from 'clsx';
import { ATextBreedProps, Box, useOnClickOutside } from '@alf/uikit';
import { InfiniteLoader } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useFetchNotificationsList } from '../../hooks';
import {
  notificationCenterActions,
  useNotificationCenterStore
} from '../../store';
import { EmptyState } from '../EmptyState';
import { Notification } from '../Notification';
import { NotificationListHeader } from '../NotificationListHeader';

import styles from './index.module.css';

const { SET_IS_NOTIFICATIONS_LIST_OPENED } = notificationCenterActions;

export const NotificationsList = ({
  bellRef,
  emptyData,
  className,
  classNames,
  customIcons,
  isNeedNotificationCounter = false,
  headerBreed
}: {
  bellRef: RefObject<HTMLElement | null>;
  emptyData?: {
    image?: ReactNode;
    imgName: string;
  };
  className?: string;
  classNames?: Record<string, Record<string, string>>;
  customIcons?: Record<string, string>;
  isNeedNotificationCounter: boolean;
  headerBreed?: ATextBreedProps;
}) => {
  const { notifications, isLoadingNotifications, isNotificationsListOpened } =
    useNotificationCenterStore([
      'notifications',
      'isLoadingNotifications',
      'isNotificationsListOpened'
    ]);

  const rootRef = useRef<HTMLElement>(null);
  const { loadMore, requestError } = useFetchNotificationsList();
  const { isDesktop } = useDeviceStore();

  const {
    listClassNames: {
      wrapperClass,
      headerClass,
      counterClass,
      listClassName = ''
    } = {},
    emptyClassNames = {},
    notificationClassNames = {}
  } = classNames || {};

  useOnClickOutside(
    () => isDesktop && SET_IS_NOTIFICATIONS_LIST_OPENED(false),
    rootRef,
    bellRef
  );

  useEffect(() => {
    if (isNotificationsListOpened && !isDesktop) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isNotificationsListOpened, isDesktop]);

  return (
    <Box
      data-role="notifications-list-wrapper"
      direction="column"
      className={clsx(styles.root, wrapperClass)}
      ref={rootRef}
    >
      <NotificationListHeader
        classNames={{ headerClass, counterClass }}
        isNeedNotificationCounter={isNeedNotificationCounter}
        count={notifications?.length ?? 0}
        headerBreed={headerBreed}
      />
      {notifications.length > 0 ? (
        <InfiniteLoader
          onLoadMore={loadMore}
          isLoading={isLoadingNotifications}
          className={clsx(styles.list, listClassName)}
          hasError={requestError}
          data-role="notification-list"
        >
          {notifications.map((notification) => (
            <Notification
              key={notification.notificationId}
              notification={notification}
              className={styles.notification}
              customClassNames={notificationClassNames}
              customIcons={customIcons}
            />
          ))}
        </InfiniteLoader>
      ) : (
        <EmptyState
          className={className}
          classNames={emptyClassNames}
          {...emptyData}
        />
      )}
    </Box>
  );
};
