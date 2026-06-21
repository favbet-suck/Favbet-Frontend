export type MessageDetails = {
  messageId: number;
  date: number;
  title: string;
  paContent: string;
  status: 'read' | 'unread';
  category: 'bonus' | 'promo' | 'news' | 'support' | 'sport' | 'casino';
};

export type NotificationDetails = {
  notificationId: number;
  date: number;
  notificationText: string;
  category: 'bonus' | 'promo' | 'news' | 'support' | 'sport' | 'casino';
  importance: string;
  messageId: number;
  notificationUrl: string | null;
};

export type NotificationPopupsDetails = {
  popupId: number;
  date: number;
  content: string;
  actionButtonName: string;
  actionButtonUrl: string;
  image: string;
  mobileImage: string;
};

export type NotificationPopup = {
  popup: NotificationPopupsDetails;
};

export type NotificationCenterStateType = {
  messageDetails: MessageDetails | Record<string, never>;
  messages:
    | {
        data: {
          [id: number]: MessageDetails;
        };
        ids: number[];
      }
    | Record<string, never>;
  messagesListPaginationData: {
    offset: number;
    initialLimit: number;
    totalCount: number;
  };
  isFetchingMessagesList: boolean;
  isFetchingMoreMessages: boolean;
  isFetchingMessageDetails: boolean;
  isFetchingNotifications: boolean;
  isNotificationsListOpened: boolean;
  hasNotifications: boolean;
  hasMoreNotifications: boolean;
  notifications: NotificationDetails[];
  notificationsPagination: {
    limit: number;
    hasMoreNotifications: boolean;
  };
  criticalNotifications: NotificationDetails[];
  isLoadingNotifications: boolean;
  isNotificationsLoaded: boolean;
  popupsNotifications: NotificationPopupsDetails[];
};

export type GetMessagesListRequestType = {
  filter: {
    category: string;
    status: string;
    date_range: {
      from: number;
      to: number;
    };
  };
  pagination: {
    limit: number;
    offset: number;
  };
};
