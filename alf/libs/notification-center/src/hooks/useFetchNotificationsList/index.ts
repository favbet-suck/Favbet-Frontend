import { useCallback, useEffect, useState } from 'react';
import { last, o } from 'ramda';
import {
  notificationCenterActions,
  NotificationDetails,
  useNotificationCenterStore
} from '../../store';

const { FETCH_NOTIFICATIONS_LIST } = notificationCenterActions;

export const useFetchNotificationsList = () => {
  const {
    notifications,
    hasNotifications,
    notificationsPagination,
    isLoadingNotifications
  } = useNotificationCenterStore([
    'notifications',
    'hasNotifications',
    'notificationsPagination',
    'isLoadingNotifications'
  ]);
  const { limit, hasMoreNotifications } = notificationsPagination;
  const [requestError, setRequestError] = useState(false);

  // we load more notifications if:
  //  1. on initial load (hasMoreNotifications is true by default)
  //  2. if we open list and there are fewer notifications than the page limit
  //  3. if we scrolled down the page and requested more notifications

  // load notifications if there are still anything to load
  const loadNotifications = useCallback(async () => {
    if (isLoadingNotifications) {
      return;
    }
    try {
      if (hasNotifications && hasMoreNotifications) {
        const lastId = o(
          (n: NotificationDetails) => n?.notificationId,
          last
        )(notifications);
        await FETCH_NOTIFICATIONS_LIST({ pagination: { limit, lastId } });

        if (requestError) {
          setRequestError(false);
        }
      }
    } catch (e) {
      setRequestError(true);
      console.error(e);
    }
  }, [
    hasMoreNotifications,
    hasNotifications,
    isLoadingNotifications,
    limit,
    notifications
  ]);

  // initial load on list open
  useEffect(() => {
    // if there are already items in the list that got there by either socket push or from previous load and some were removed
    if (notifications.length < limit && !requestError) {
      loadNotifications();
    }
  }, [limit, loadNotifications, notifications.length, requestError]);

  return { loadMore: loadNotifications, requestError };
};
