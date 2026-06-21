import { uniqBy } from 'lodash-es';
import { descend, lensProp, over, pipe, prop, propEq, reject } from 'ramda';
import { makeActions } from '@namespace/helpers-store';
import {
  getMessageDetails,
  getMessagesList,
  getNotificationsInitialData,
  getNotificationsList,
  readNotification,
  skipNotification
} from '../api';
import { normalizeMessages } from './normalizers';
import { useNotificationCenterStore } from './store';
import {
  GetMessagesListRequestType,
  NotificationCenterStateType,
  NotificationDetails,
  NotificationPopup
} from './types';

export const actionsCreator = ({
  setState,
  getState
}: {
  setState: (state: Partial<NotificationCenterStateType>) => void;
  getState: () => NotificationCenterStateType;
}) => ({
  SET_IS_NOTIFICATIONS_LIST_OPENED: (
    isOpened: boolean | ((arg: boolean) => boolean)
  ) => {
    const state = getState();

    setState({
      isNotificationsListOpened:
        typeof isOpened === 'function'
          ? isOpened(state.isNotificationsListOpened)
          : isOpened
    });
  },
  ADD_CRITICAL_NOTIFICATION: ({
    notification,
    isAddToQueue
  }: {
    notification: NotificationDetails;
    isAddToQueue: boolean;
  }) => {
    const state = getState();

    setState({
      criticalNotifications: isAddToQueue
        ? [...state.criticalNotifications, notification]
        : [notification]
    });
  },
  SET_HAS_NOTIFICATIONS: (hasNotifications: boolean) => {
    setState({ hasNotifications });
  },
  REMOVE_NOTIFICATION_BY_MESSAGE_ID: (messageId: number) => {
    const state = getState();

    const updatedState = pipe(
      over(
        lensProp<NotificationCenterStateType, 'notifications'>('notifications'),
        reject(propEq(messageId, 'messageId'))
      ),
      over(
        lensProp<NotificationCenterStateType, 'criticalNotifications'>(
          'criticalNotifications'
        ),
        reject(propEq(messageId, 'messageId'))
      )
    )(state);

    setState(updatedState);
  },
  ADD_NOTIFICATIONS: ({
    notifications,
    notificationsPagination
  }: {
    notifications: NotificationDetails[];
    notificationsPagination?: {
      totalCount: number;
      hasMoreNotifications: boolean;
    };
  }) => {
    const state = getState();

    const nextNotifications = uniqBy(
      [...state.notifications, ...notifications].sort(descend(prop('date'))),
      'notificationId'
    );

    setState({
      notifications: nextNotifications,
      notificationsPagination: {
        ...state.notificationsPagination,
        ...notificationsPagination
      }
    });
  },
  ADD_NC_POPUPS: ({ popup }: NotificationPopup) => {
    const state = getState();

    setState({
      popupsNotifications: [popup, ...state.popupsNotifications]
    });
  },
  FETCH_MESSAGES_LIST_DATA: async ({
    filter,
    pagination
  }: GetMessagesListRequestType) => {
    try {
      const state = getState();
      setState({ isFetchingMessagesList: true });

      const messagesListData = await getMessagesList({ filter, pagination });
      const { items, pagination: paginationResponse } = messagesListData;
      const { totalCount } = paginationResponse;

      setState({
        messages: normalizeMessages(items),
        messagesListPaginationData: {
          ...state.messagesListPaginationData,
          offset: items.length,
          totalCount
        }
      });
    } catch (e) {
      console.error(e);
    } finally {
      setState({ isFetchingMessagesList: false });
    }
  },
  LOAD_MORE_MESSAGES: async ({
    filter,
    pagination
  }: GetMessagesListRequestType) => {
    try {
      const state = getState();
      setState({ isFetchingMoreMessages: true });

      const messagesListData = await getMessagesList({ filter, pagination });
      const { items, pagination: paginationResponse } = messagesListData;
      const { totalCount } = paginationResponse;
      const { ids, data } = normalizeMessages(items);

      setState({
        messages: {
          ids: [...state.messages.ids, ...ids],
          data: { ...state.messages.data, ...data }
        },
        messagesListPaginationData: {
          ...state.messagesListPaginationData,
          offset: [...state.messages.ids, ...ids].length,
          totalCount
        }
      });
    } catch (e) {
      console.error(e);
    } finally {
      setState({ isFetchingMoreMessages: false });
    }
  },
  FETCH_MESSAGE_DETAILS: async (messageId: number) => {
    try {
      setState({ isFetchingMessageDetails: true });

      const messageData = await getMessageDetails(messageId);
      notificationCenterActions.REMOVE_NOTIFICATION_BY_MESSAGE_ID(messageId);

      setState({
        messageDetails: messageData
      });
    } catch (e) {
      console.error(e);
    } finally {
      setState({ isFetchingMessageDetails: false });
    }
  },
  FETCH_NOTIFICATIONS_INITIAL_DATA: async () => {
    try {
      setState({ isFetchingNotifications: true });
      const nfInitData = await getNotificationsInitialData();
      const { notifications = [], popups = [], hasNotifications } = nfInitData;

      setState({
        hasNotifications,
        criticalNotifications: notifications,
        popupsNotifications: popups
      });
    } catch (e) {
      console.error(e);
    } finally {
      setState({ isFetchingNotifications: false });
    }
  },
  FETCH_NOTIFICATIONS_LIST: async ({
    pagination
  }: {
    pagination: {
      lastId: number | undefined;
      limit: number;
    };
  }) => {
    try {
      setState({ isLoadingNotifications: true });
      const { items, pagination: notificationsPagination } =
        await getNotificationsList({ pagination });

      notificationCenterActions.ADD_NOTIFICATIONS({
        notifications: items,
        notificationsPagination
      });
    } catch (e) {
      console.error(e);
      throw e;
    } finally {
      setState({ isLoadingNotifications: false });
    }
  },
  READ_NOTIFICATION: async (notificationId: number) => {
    const state = getState();

    setState({
      notifications: state.notifications.filter(
        (n) => n.notificationId !== notificationId
      ),
      criticalNotifications: state.criticalNotifications.filter(
        (n) => n.notificationId !== notificationId
      )
    });

    try {
      await readNotification({ notificationId });
    } catch (e) {
      console.error(e);
    }
  },
  SKIP_NOTIFICATION: async (notificationId: number) => {
    const state = getState();
    setState({
      criticalNotifications: state.criticalNotifications.filter(
        (n) => n.notificationId !== notificationId
      )
    });

    try {
      await skipNotification({ notificationId });
    } catch (e) {
      console.error(e);
    }
  },
  SKIP_POPUP_NOTIFICATION: async (popupId: number) => {
    const state = getState();

    setState({
      popupsNotifications: state.popupsNotifications.filter(
        (n) => n.popupId !== popupId
      )
    });
  }
});

export const notificationCenterActions = makeActions(
  actionsCreator,
  useNotificationCenterStore
);
