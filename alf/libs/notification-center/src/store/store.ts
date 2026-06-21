import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { NotificationCenterStateType } from './types';

export const initialState: NotificationCenterStateType = {
  messageDetails: {},
  messages: {},
  messagesListPaginationData: {
    offset: 0,
    initialLimit: 30,
    totalCount: 0
  },
  isFetchingMessagesList: true,
  isFetchingMoreMessages: false,
  isFetchingMessageDetails: true,
  isFetchingNotifications: true,

  isNotificationsListOpened: false,
  hasNotifications: false,
  hasMoreNotifications: false,
  notifications: [],
  notificationsPagination: {
    limit: 30,
    hasMoreNotifications: true
  },
  criticalNotifications: [],
  popupsNotifications: [],
  isLoadingNotifications: false,
  isNotificationsLoaded: false
};

export const useNotificationCenterStore =
  createHookStore<NotificationCenterStateType>(
    STORE_NAMES.NOTIFICATION_CENTER,
    initialState
  );
