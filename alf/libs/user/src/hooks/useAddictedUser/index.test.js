import { renderHook } from '@testing-library/react';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { useUserStore } from '../../store';
import { useAddictedUser } from './index';

let mockCustomNotification;

jest.mock('@namespace/notifications/src/hooks/useNotifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('@namespace/notifications/src/constants', () => ({
  NOTIFICATION_TYPES: {
    ADDICTED_USER: 'ADDICTED_USER'
  }
}));

describe('useAddictedUser', () => {
  beforeEach(() => {
    mockCustomNotification = jest.fn();
    useNotifications.mockReturnValue({
      customNotification: mockCustomNotification
    });
  });

  it('should call customNotification when user is addicted', () => {
    useUserStore.setState({ accountStatuses: { isAddictedUser: true } });

    renderHook(() => useAddictedUser());

    expect(mockCustomNotification).toHaveBeenCalledTimes(1);
    expect(mockCustomNotification).toHaveBeenCalledWith({
      notificationType: 'ADDICTED_USER',
      timeout: null
    });
  });

  it('should not call customNotification when user is not addicted', () => {
    useUserStore.setState({ accountStatuses: { isAddictedUser: false } });

    renderHook(() => useAddictedUser());

    expect(mockCustomNotification).toHaveBeenCalledTimes(0);
  });
});
