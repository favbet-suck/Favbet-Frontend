import { act } from '@testing-library/react';
import {
  getMessageDetails,
  getMessagesList,
  getNotificationsInitialData,
  getNotificationsList,
  readNotification,
  skipNotification
} from '../api';
import {
  initialState,
  notificationCenterActions,
  useNotificationCenterStore
} from './index';

jest.mock('../api', () => ({
  getMessageDetails: jest.fn(),
  getMessagesList: jest.fn(),
  getNotificationsInitialData: jest.fn(),
  getNotificationsList: jest.fn(),
  readNotification: jest.fn(),
  skipNotification: jest.fn()
}));

describe('notification-center/actions', () => {
  beforeEach(() => {
    // reset store state before each test
    useNotificationCenterStore.setState(initialState);
    jest.clearAllMocks();
  });

  it('SET_IS_NOTIFICATIONS_LIST_OPENED sets boolean and supports updater fn', () => {
    expect(
      useNotificationCenterStore.getState().isNotificationsListOpened
    ).toBe(false);

    act(() => notificationCenterActions.SET_IS_NOTIFICATIONS_LIST_OPENED(true));
    expect(
      useNotificationCenterStore.getState().isNotificationsListOpened
    ).toBe(true);

    act(() =>
      notificationCenterActions.SET_IS_NOTIFICATIONS_LIST_OPENED((v) => !v)
    );
    expect(
      useNotificationCenterStore.getState().isNotificationsListOpened
    ).toBe(false);
  });

  it('ADD_CRITICAL_NOTIFICATION replaces or appends based on isAddToQueue', () => {
    const n1 = {
      notificationId: 1,
      date: 10,
      notificationText: 'notification text',
      category: 'bonus' as const,
      importance: 'critical',
      messageId: 101,
      notificationUrl: null
    };
    const n2 = { ...n1, notificationId: 2, date: 11 };

    act(() =>
      notificationCenterActions.ADD_CRITICAL_NOTIFICATION({
        notification: n1,
        isAddToQueue: false
      })
    );
    expect(useNotificationCenterStore.getState().criticalNotifications).toEqual(
      [n1]
    );

    act(() =>
      notificationCenterActions.ADD_CRITICAL_NOTIFICATION({
        notification: n2,
        isAddToQueue: true
      })
    );
    expect(useNotificationCenterStore.getState().criticalNotifications).toEqual(
      [n1, n2]
    );
  });

  it('SET_HAS_NOTIFICATIONS updates flag', () => {
    expect(useNotificationCenterStore.getState().hasNotifications).toBe(false);
    act(() => notificationCenterActions.SET_HAS_NOTIFICATIONS(true));
    expect(useNotificationCenterStore.getState().hasNotifications).toBe(true);
  });

  it('REMOVE_NOTIFICATION_BY_MESSAGE_ID removes from notifications and criticalNotifications', () => {
    const toRemove = {
      notificationId: 1,
      date: 1,
      notificationText: 'notification text',
      category: 'bonus' as const,
      importance: '',
      messageId: 777,
      notificationUrl: null
    };
    const keep = { ...toRemove, notificationId: 2, messageId: 888 };

    useNotificationCenterStore.setState({
      notifications: [toRemove, keep],
      criticalNotifications: [keep, toRemove]
    });

    act(() => notificationCenterActions.REMOVE_NOTIFICATION_BY_MESSAGE_ID(777));

    const state = useNotificationCenterStore.getState();
    expect(state.notifications).toEqual([keep]);
    expect(state.criticalNotifications).toEqual([keep]);
  });

  it('ADD_NOTIFICATIONS merges, sorts desc by date, uniques by notificationId and updates pagination', () => {
    const existing = {
      notificationId: 1,
      date: 5,
      notificationText: 'notification text',
      category: 'bonus' as const,
      importance: '',
      messageId: 1,
      notificationUrl: null
    };
    const n1 = { ...existing, date: 10 }; // duplicate id, newer date
    const n2 = { ...existing, notificationId: 2, date: 7 };

    useNotificationCenterStore.setState({
      notifications: [existing],
      notificationsPagination: { limit: 30, hasMoreNotifications: true }
    });

    act(() =>
      notificationCenterActions.ADD_NOTIFICATIONS({
        notifications: [n2, n1],
        notificationsPagination: { totalCount: 2, hasMoreNotifications: false }
      })
    );

    const state = useNotificationCenterStore.getState();
    expect(state.notifications.map((n) => n.notificationId)).toEqual([1, 2]);
    expect(state.notifications[0].date).toBe(10);
    expect(state.notificationsPagination).toEqual(
      expect.objectContaining({
        limit: 30,
        hasMoreNotifications: false,
        totalCount: 2
      })
    );
  });

  it('FETCH_MESSAGES_LIST_DATA fetches, normalizes and sets pagination; toggles loading flag', async () => {
    const items = [
      {
        messageId: 11,
        date: 1,
        title: 'title',
        paContent: 'content',
        status: 'unread',
        category: 'bonus'
      }
    ];
    (getMessagesList as jest.Mock).mockResolvedValue({
      items,
      pagination: { totalCount: 100 }
    });

    expect(useNotificationCenterStore.getState().isFetchingMessagesList).toBe(
      true
    );
    await act(() =>
      notificationCenterActions.FETCH_MESSAGES_LIST_DATA({
        filter: {
          category: 'all',
          status: 'all',
          date_range: { from: 0, to: 0 }
        },
        pagination: { limit: 30, offset: 0 }
      })
    );

    const state = useNotificationCenterStore.getState();
    expect(state.isFetchingMessagesList).toBe(false);
    expect(state.messages).toEqual({
      data: { 11: items[0] },
      ids: [11]
    });
    expect(state.messagesListPaginationData).toEqual({
      offset: 1,
      initialLimit: 30,
      totalCount: 100
    });
  });

  it('LOAD_MORE_MESSAGES appends normalized messages and updates offset/totalCount; toggles loading flag', async () => {
    useNotificationCenterStore.setState({
      messages: {
        data: {
          1: {
            messageId: 1,
            date: 0,
            title: 'title1',
            paContent: 'content1',
            status: 'unread',
            category: 'bonus' as const
          }
        },
        ids: [1]
      }
    });

    const items = [
      {
        messageId: 2,
        date: 2,
        title: 'title2',
        paContent: 'content2',
        status: 'unread',
        category: 'bonus' as const
      }
    ];
    (getMessagesList as jest.Mock).mockResolvedValue({
      items,
      pagination: { totalCount: 101 }
    });

    await act(() =>
      notificationCenterActions.LOAD_MORE_MESSAGES({
        filter: {
          category: 'all',
          status: 'all',
          date_range: { from: 0, to: 0 }
        },
        pagination: { limit: 30, offset: 1 }
      })
    );

    const state = useNotificationCenterStore.getState();
    expect(state.isFetchingMoreMessages).toBe(false);
    expect(state.messages.ids).toEqual([1, 2]);
    expect(state.messages.data[2]).toEqual(items[0]);
    expect(state.messagesListPaginationData.totalCount).toBe(101);
    expect(state.messagesListPaginationData.offset).toBe(2);
  });

  it('FETCH_MESSAGE_DETAILS fetches, removes by messageId from lists, sets details and toggles loader', async () => {
    useNotificationCenterStore.setState({
      notifications: [
        {
          notificationId: 1,
          date: 1,
          notificationText: 'notification text 1',
          category: 'bonus' as const,
          importance: '',
          messageId: 42,
          notificationUrl: null
        }
      ],
      criticalNotifications: [
        {
          notificationId: 2,
          date: 1,
          notificationText: 'notification text 2',
          category: 'bonus' as const,
          importance: '',
          messageId: 42,
          notificationUrl: null
        }
      ]
    });

    const details = {
      messageId: 42,
      date: 2,
      title: 'title',
      paContent: 'content',
      status: 'read',
      category: 'bonus'
    } as const;
    (getMessageDetails as jest.Mock).mockResolvedValue(details);

    await act(() => notificationCenterActions.FETCH_MESSAGE_DETAILS(42));

    const state = useNotificationCenterStore.getState();
    expect(state.isFetchingMessageDetails).toBe(false);
    expect(state.notifications).toEqual([]);
    expect(state.criticalNotifications).toEqual([]);
    expect(state.messageDetails).toEqual(details);
  });

  it('FETCH_NOTIFICATIONS_INITIAL_DATA sets hasNotifications and criticalNotifications', async () => {
    (getNotificationsInitialData as jest.Mock).mockResolvedValue({
      notifications: [
        {
          notificationId: 9,
          date: 9,
          notificationText: 'notification text',
          category: 'news',
          importance: '',
          messageId: 0,
          notificationUrl: null
        }
      ],
      hasNotifications: true
    });

    await act(() =>
      notificationCenterActions.FETCH_NOTIFICATIONS_INITIAL_DATA()
    );

    const state = useNotificationCenterStore.getState();
    expect(state.hasNotifications).toBe(true);
    expect(state.criticalNotifications[0].notificationId).toBe(9);
  });

  it('FETCH_NOTIFICATIONS_LIST fetches list, calls add and toggles loading flag', async () => {
    (getNotificationsList as jest.Mock).mockResolvedValue({
      items: [
        {
          notificationId: 3,
          date: 3,
          notificationText: 'notification text',
          category: 'promo' as const,
          importance: '',
          messageId: 7,
          notificationUrl: null
        }
      ],
      pagination: { lastId: 3, limit: 30, hasMoreNotifications: false }
    });

    await act(() =>
      notificationCenterActions.FETCH_NOTIFICATIONS_LIST({
        pagination: { lastId: undefined, limit: 30 }
      })
    );

    const state = useNotificationCenterStore.getState();
    expect(state.isLoadingNotifications).toBe(false);
    expect(state.notifications.length).toBe(1);
    expect(state.notifications[0].notificationId).toBe(3);
    expect(state.notificationsPagination.hasMoreNotifications).toBe(false);
  });

  it('READ_NOTIFICATION filters out notification and critical notification; calls API', async () => {
    useNotificationCenterStore.setState({
      notifications: [
        {
          notificationId: 4,
          date: 1,
          notificationText: 'notification text',
          category: 'bonus' as const,
          importance: '',
          messageId: 1,
          notificationUrl: null
        }
      ],
      criticalNotifications: [
        {
          notificationId: 4,
          date: 1,
          notificationText: 'notification text',
          category: 'bonus' as const,
          importance: '',
          messageId: 1,
          notificationUrl: null
        }
      ]
    });

    (readNotification as jest.Mock).mockResolvedValue({});

    await act(() => notificationCenterActions.READ_NOTIFICATION(4));

    const state = useNotificationCenterStore.getState();
    expect(state.notifications).toEqual([]);
    expect(state.criticalNotifications).toEqual([]);
    expect(readNotification).toHaveBeenCalledWith({ notificationId: 4 });
  });

  it('SKIP_NOTIFICATION filters only criticalNotifications; calls API', async () => {
    useNotificationCenterStore.setState({
      notifications: [
        {
          notificationId: 5,
          date: 1,
          notificationText: 'notification text',
          category: 'bonus' as const,
          importance: '',
          messageId: 1,
          notificationUrl: null
        }
      ],
      criticalNotifications: [
        {
          notificationId: 5,
          date: 1,
          notificationText: 'critical notification text',
          category: 'bonus' as const,
          importance: '',
          messageId: 1,
          notificationUrl: null
        }
      ]
    });

    (skipNotification as jest.Mock).mockResolvedValue({});

    await act(() => notificationCenterActions.SKIP_NOTIFICATION(5));

    const state = useNotificationCenterStore.getState();
    expect(state.notifications.length).toBe(1); // unchanged
    expect(state.criticalNotifications).toEqual([]);
    expect(skipNotification).toHaveBeenCalledWith({ notificationId: 5 });
  });
});
