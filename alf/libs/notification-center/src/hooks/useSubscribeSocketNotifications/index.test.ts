import { renderHook } from '@testing-library/react';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import {
  notificationCenterActions,
  useNotificationCenterStore
} from '../../store';
import { useIsCritAllowedOnCurrentPage } from '../useIsCritAllowedOnCurrentPage';
import { useSubscribeSocketNotifications } from './index';

jest.mock('@namespace/socket', () => ({
  socketSubscribe: jest.fn(),
  socketUnsubscribe: jest.fn()
}));

jest.mock('../../store', () => ({
  notificationCenterActions: {
    ADD_NOTIFICATIONS: jest.fn(),
    ADD_CRITICAL_NOTIFICATION: jest.fn(),
    SET_HAS_NOTIFICATIONS: jest.fn()
  },
  useNotificationCenterStore: jest.fn()
}));

jest.mock('../useIsCritAllowedOnCurrentPage', () => ({
  useIsCritAllowedOnCurrentPage: jest.fn()
}));

const mockSocketSubscribe = socketSubscribe as jest.Mock;
const mockSocketUnsubscribe = socketUnsubscribe as jest.Mock;
const mockUseNotificationCenterStore =
  useNotificationCenterStore as unknown as jest.Mock;
const mockUseIsCritAllowedOnCurrentPage =
  useIsCritAllowedOnCurrentPage as jest.Mock;

const mockAddNotifications =
  notificationCenterActions.ADD_NOTIFICATIONS as jest.Mock;
const mockAddCriticalNotification =
  notificationCenterActions.ADD_CRITICAL_NOTIFICATION as jest.Mock;
const mockSetHasNotifications =
  notificationCenterActions.SET_HAS_NOTIFICATIONS as jest.Mock;

describe('useSubscribeSocketNotifications', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseNotificationCenterStore.mockReturnValue(false);
    mockUseIsCritAllowedOnCurrentPage.mockReturnValue(true);
  });

  it('should subscribe to socket on mount', () => {
    renderHook(() => useSubscribeSocketNotifications());

    expect(mockSocketSubscribe).toHaveBeenCalledWith({
      name: 'NotificationCenterNotifications',
      types: ['notificationCenterNewNotification'],
      callback: expect.any(Function)
    });
  });

  it('should unsubscribe from socket on unmount', () => {
    const { unmount } = renderHook(() => useSubscribeSocketNotifications());

    unmount();

    expect(mockSocketUnsubscribe).toHaveBeenCalledWith(
      'NotificationCenterNotifications'
    );
  });

  it('should handle notification data correctly', () => {
    renderHook(() => useSubscribeSocketNotifications());

    const { callback } = mockSocketSubscribe.mock.calls[0][0];
    const notificationData = {
      data: {
        notification: {
          notification_id: 1,
          date: 1234567890,
          notification_text: 'Test notification',
          category: 'bonus',
          importance: '',
          message_id: 100,
          notification_url: 'some url'
        },
        has_notifications: true
      }
    };

    callback(notificationData);

    expect(mockAddNotifications).toHaveBeenCalledWith({
      notifications: [
        expect.objectContaining({
          notificationId: 1,
          notificationText: 'Test notification',
          category: 'bonus'
        })
      ]
    });
    expect(mockSetHasNotifications).toHaveBeenCalledWith(true);
  });

  it('should handle critical notifications when crits are allowed', () => {
    mockUseIsCritAllowedOnCurrentPage.mockReturnValue(true);
    renderHook(() => useSubscribeSocketNotifications());

    const { callback } = mockSocketSubscribe.mock.calls[0][0];
    const notificationData = {
      data: {
        notification: {
          notification_id: 1,
          date: 1234567890,
          notification_text: 'Critical notification',
          category: 'bonus',
          importance: 'critical',
          message_id: 100,
          notification_url: 'some url'
        },
        has_notifications: true
      }
    };

    callback(notificationData);

    expect(mockAddCriticalNotification).toHaveBeenCalledWith({
      notification: expect.objectContaining({
        notificationId: 1,
        importance: 'critical'
      }),
      isAddToQueue: true
    });
  });

  it('should handle critical notifications when crits are not allowed', () => {
    mockUseIsCritAllowedOnCurrentPage.mockReturnValue(false);
    renderHook(() => useSubscribeSocketNotifications());

    const { callback } = mockSocketSubscribe.mock.calls[0][0];
    const notificationData = {
      data: {
        notification: {
          notification_id: 1,
          date: 1234567890,
          notification_text: 'Critical notification',
          category: 'bonus',
          importance: 'critical',
          message_id: 100,
          notification_url: 'some url'
        },
        has_notifications: true
      }
    };

    callback(notificationData);

    expect(mockAddCriticalNotification).toHaveBeenCalledWith({
      notification: expect.objectContaining({
        notificationId: 1,
        importance: 'critical'
      }),
      isAddToQueue: false
    });
  });
});
