import { renderHook } from '@testing-library/react';
import { useNotifications } from '@namespace/notifications';
import { useUserStore } from '@namespace/user/src/store';
import { useSuspendedUser } from './index';

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn(),
  NOTIFICATION_TYPES: {
    SUSPENDED_USER: 'SUSPENDED_USER'
  }
}));

jest.mock('@namespace/user', () => ({}));

describe('useSuspendedUser', () => {
  const mockCustomNotification = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useNotifications as jest.Mock).mockReturnValue({
      customNotification: mockCustomNotification
    });
  });

  it('should call customNotification when user is suspended', () => {
    useUserStore.setState({ accountStatuses: { isSuspendedUser: true } });

    renderHook(() => useSuspendedUser());

    expect(mockCustomNotification).toHaveBeenCalledTimes(1);
    expect(mockCustomNotification).toHaveBeenCalledWith({
      notificationType: 'SUSPENDED_USER',
      timeout: null
    });
  });

  it('should not call customNotification when user is not suspended', () => {
    useUserStore.setState({ accountStatuses: { isSuspendedUser: false } });

    renderHook(() => useSuspendedUser());

    expect(mockCustomNotification).toHaveBeenCalledTimes(0);
  });
});
