import { act, renderHook } from '@testing-library/react';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { IHUB_NOTIFICATION_TYPES } from '../../constants';
import { useGameRgSocketError } from '.';

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('@namespace/socket', () => ({
  socketSubscribe: jest.fn(),
  socketUnsubscribe: jest.fn()
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn(),
  NOTIFICATION_TYPES: {
    RG_SOCKET_MESSAGE: 'RG_SOCKET_MESSAGE'
  }
}));

describe('useGameRgSocketError', () => {
  let onIHubNotificationMock: jest.Mock;
  let customNotificationMock: jest.Mock;

  beforeEach(() => {
    onIHubNotificationMock = jest.fn();
    customNotificationMock = jest.fn();

    (useNotifications as jest.Mock).mockReturnValue({
      customNotification: customNotificationMock
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('subscribes to the socket on mount', () => {
    renderHook(() => useGameRgSocketError(onIHubNotificationMock));

    expect(socketSubscribe).toHaveBeenCalledWith({
      name: 'ihub_notification',
      types: ['ihub_notification'],
      callback: expect.any(Function)
    });
  });

  it('handles blocked_by_max_bet_limit notification correctly', () => {
    renderHook(() => useGameRgSocketError(onIHubNotificationMock));

    const { callback } = (socketSubscribe as jest.Mock).mock.calls[0][0];

    act(() => {
      callback({
        data: { type: IHUB_NOTIFICATION_TYPES.blocked_by_max_bet_limit }
      });
    });

    expect(customNotificationMock).toHaveBeenCalledWith({
      NotificationComponent: expect.any(Function),
      timeout: null,
      notificationProps: {
        errorCode: IHUB_NOTIFICATION_TYPES.blocked_by_max_bet_limit
      },
      notificationType: NOTIFICATION_TYPES.RG_SOCKET_MESSAGE
    });

    expect(onIHubNotificationMock).not.toHaveBeenCalled();
  });

  it('calls onIHubNotification for other notification types', () => {
    renderHook(() => useGameRgSocketError(onIHubNotificationMock));

    const { callback } = (socketSubscribe as jest.Mock).mock.calls[0][0];

    act(() => {
      callback({ data: { type: 'some_other_type' } });
    });

    expect(onIHubNotificationMock).toHaveBeenCalledWith('some_other_type');
    expect(customNotificationMock).not.toHaveBeenCalled();
  });

  it('unsubscribes from the socket on unmount', () => {
    const { unmount } = renderHook(() =>
      useGameRgSocketError(onIHubNotificationMock)
    );

    unmount();

    expect(socketUnsubscribe).toHaveBeenCalledWith('ihub_notification');
  });
});
