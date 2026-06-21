import { renderHook } from '@testing-library/react';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { useUserStore } from '../../store';
import { useSessionExpireCheck } from './index';

jest.mock('@namespace/notifications/src/hooks/useNotifications', () => ({
  useNotifications: jest.fn().mockReturnValue({
    customNotification: jest.fn()
  })
}));

jest.mock('@namespace/socket', () => ({
  socketSubscribe: jest.fn((data) => {
    data.callback();
  }),
  socketUnsubscribe: jest.fn()
}));

describe('libs/user/src/hooks/useSessionExpireCheck/index.test.js', () => {
  it('should call customNotification', async () => {
    const mockCustomNotification = jest.fn();
    useUserStore.setState({ isLoggingOut: false });

    useNotifications.mockImplementation(() => ({
      customNotification: mockCustomNotification
    }));

    renderHook(() => useSessionExpireCheck());

    const expectedParams = {
      notificationProps: {
        message: 'sessionExpireCheck.sessionClosed'
      },
      notificationType: 'sessionExpiredPopup',
      timeout: null
    };

    expect(mockCustomNotification).toHaveBeenNthCalledWith(1, expectedParams);
  });

  it('should not call customNotification when "isLoggingOut" true', async () => {
    const mockCustomNotification = jest.fn();
    useUserStore.setState({ isLoggingOut: true });

    useNotifications.mockImplementation(() => ({
      customNotification: mockCustomNotification
    }));

    renderHook(() => useSessionExpireCheck());

    expect(mockCustomNotification).toHaveBeenCalledTimes(0);
  });
});
