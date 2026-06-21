import { renderHook } from '@testing-library/react';
import { NOTIFICATION_TYPES } from '../../constants';
import { useNotificationsStore } from '../../store';
import { useNotificationsQueue } from './index';

jest.mock('../../store', () => ({
  useNotificationsStore: jest.fn()
}));

const mockUseNotificationsStore = useNotificationsStore as unknown as jest.Mock;

describe('useNotificationsQueue', () => {
  it('should return empty array when no notifications are shown', () => {
    mockUseNotificationsStore.mockReturnValue([
      { isShown: false, notificationType: NOTIFICATION_TYPES.DEFAULT },
      { isShown: false, notificationType: NOTIFICATION_TYPES.SESSION_EXPIRED }
    ]);

    const { result } = renderHook(() => useNotificationsQueue());

    expect(result.current).toEqual([]);
  });

  it('should return single notification when only one is shown', () => {
    const notification = {
      isShown: true,
      notificationType: NOTIFICATION_TYPES.DEFAULT
    };
    mockUseNotificationsStore.mockReturnValue([notification]);

    const { result } = renderHook(() => useNotificationsQueue());

    expect(result.current).toEqual([notification]);
  });

  it('should sort notifications by priority', () => {
    const notifications = [
      { isShown: true, notificationType: NOTIFICATION_TYPES.DEFAULT },
      { isShown: true, notificationType: NOTIFICATION_TYPES.SUSPENDED_USER },
      { isShown: true, notificationType: NOTIFICATION_TYPES.SESSION_EXPIRED }
    ];
    mockUseNotificationsStore.mockReturnValue(notifications);

    const { result } = renderHook(() => useNotificationsQueue());

    expect(result.current).toEqual([notifications[1]]);
  });

  it('should prioritize notifications with override', () => {
    const notifications = [
      {
        isShown: true,
        notificationType: NOTIFICATION_TYPES.DEFAULT,
        priorityOverride: 100
      },
      { isShown: true, notificationType: NOTIFICATION_TYPES.SESSION_EXPIRED },
      { isShown: true, notificationType: NOTIFICATION_TYPES.SUSPENDED_USER }
    ];
    mockUseNotificationsStore.mockReturnValue(notifications);

    const { result } = renderHook(() => useNotificationsQueue());

    expect(result.current).toEqual([notifications[0]]);
  });

  it('should return last notification when priorities are equal', () => {
    const notifications = [
      { isShown: true, notificationType: NOTIFICATION_TYPES.DEFAULT },
      { isShown: true, notificationType: NOTIFICATION_TYPES.DEFAULT },
      { isShown: true, notificationType: NOTIFICATION_TYPES.DEFAULT }
    ];
    mockUseNotificationsStore.mockReturnValue(notifications);

    const { result } = renderHook(() => useNotificationsQueue());

    expect(result.current).toEqual([notifications[2]]);
  });

  it('should use default priority when type is not in PRIORITIES', () => {
    const notifications = [
      { isShown: true, notificationType: 'unknown' },
      { isShown: true, notificationType: NOTIFICATION_TYPES.DEFAULT }
    ];
    mockUseNotificationsStore.mockReturnValue(notifications);

    const { result } = renderHook(() => useNotificationsQueue());

    expect(result.current).toEqual([notifications[1]]);
  });
});
