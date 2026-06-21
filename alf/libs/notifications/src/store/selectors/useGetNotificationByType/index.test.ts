import { renderHook } from '@testing-library/react';
import { useNotificationsStore } from '../..';
import { useGetNotificationByType } from './index';

jest.mock('../..', () => ({
  useNotificationsStore: jest.fn()
}));

describe('useGetNotificationByType', () => {
  const mockNotifications = [
    { notificationType: 'type1', message: 'Test message 1' },
    { notificationType: 'type2', message: 'Test message 2' }
  ];

  it('should return the notification when type matches', () => {
    (useNotificationsStore as unknown as jest.Mock).mockImplementation(
      (selector) => selector({ notifications: mockNotifications })
    );

    const { result } = renderHook(() => useGetNotificationByType('type1'));

    expect(result.current).toEqual(mockNotifications[0]);
  });

  it('should return undefined when type does not match', () => {
    (useNotificationsStore as unknown as jest.Mock).mockImplementation(
      (selector) => selector({ notifications: mockNotifications })
    );

    const { result } = renderHook(() =>
      useGetNotificationByType('nonExistentType')
    );

    expect(result.current).toBeUndefined();
  });

  it('should return undefined when notifications array is empty', () => {
    (useNotificationsStore as unknown as jest.Mock).mockImplementation(
      (selector) => selector({ notifications: [] })
    );

    const { result } = renderHook(() => useGetNotificationByType('type1'));

    expect(result.current).toBeUndefined();
  });
});
