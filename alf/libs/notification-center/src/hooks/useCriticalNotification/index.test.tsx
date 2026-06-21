import { renderHook } from '@testing-library/react';
import {
  notificationsActions,
  useNotifications,
  useNotificationsStore
} from '@namespace/notifications';
import { useNotificationCenterStore } from '../../store';
import { useIsCritAllowedOnCurrentPage } from '../useIsCritAllowedOnCurrentPage';
import { useCriticalNotification } from './index';

jest.mock('@namespace/notifications', () => ({
  NOTIFICATION_TYPES: {
    NOTIFICATION_CENTER_CRITICAL_NOTIFICATION:
      'notificationCenterCriticalNotification'
  },
  notificationsActions: {
    removeNotification: jest.fn()
  },
  useNotifications: jest.fn(),
  useNotificationsStore: jest.fn()
}));

jest.mock('../../store', () => ({
  useNotificationCenterStore: jest.fn()
}));

jest.mock('../useIsCritAllowedOnCurrentPage', () => ({
  useIsCritAllowedOnCurrentPage: jest.fn()
}));

jest.mock('../../components/CriticalNotification', () => ({
  CriticalNotification: () => <div>CriticalNotification</div>
}));

describe('useCriticalNotification', () => {
  const customNotification = jest.fn();

  beforeEach(() => {
    (useNotifications as jest.Mock).mockReturnValue({
      customNotification
    });
    (useNotificationsStore as unknown as jest.Mock).mockReturnValue([]);
  });

  it('does not show or remove notification if not allowed and no critical notifications', () => {
    (useNotificationCenterStore as unknown as jest.Mock).mockReturnValue([]);
    (useIsCritAllowedOnCurrentPage as jest.Mock).mockReturnValue(false);

    renderHook(() => useCriticalNotification());

    expect(customNotification).not.toHaveBeenCalled();
  });

  it('shows critical notification when allowed and no active critical shown', () => {
    (useNotificationCenterStore as unknown as jest.Mock).mockReturnValue([
      { id: 1 }
    ]);
    (useIsCritAllowedOnCurrentPage as jest.Mock).mockReturnValue(true);

    renderHook(() => useCriticalNotification());

    expect(customNotification).toHaveBeenCalledTimes(1);
  });

  it('calls customNotification with correct payload', () => {
    (useNotificationCenterStore as unknown as jest.Mock).mockReturnValue([
      { id: 1 }
    ]);
    (useIsCritAllowedOnCurrentPage as jest.Mock).mockReturnValue(true);

    const settings = {
      withOverlay: true,
      hideDelay: 100,
      classNames: {
        wrapperClass: 'wrapperClass'
      }
    };

    renderHook(() => useCriticalNotification(settings));

    expect(customNotification).toHaveBeenCalledWith({
      NotificationComponent: expect.any(Function),
      timeout: null,
      notificationType: 'notificationCenterCriticalNotification',
      notificationProps: { settings }
    });
  });

  it('removes notification when not allowed or empty list and it is active', () => {
    (useNotificationsStore as unknown as jest.Mock).mockReturnValue([
      { notificationType: 'notificationCenterCriticalNotification' }
    ]);
    (useNotificationCenterStore as unknown as jest.Mock).mockReturnValue([]);
    (useIsCritAllowedOnCurrentPage as jest.Mock).mockReturnValue(true);

    renderHook(() => useCriticalNotification());

    expect(notificationsActions.removeNotification).toHaveBeenCalledWith(
      'notificationCenterCriticalNotification'
    );
  });

  it('does not show duplicate critical notification if already active', () => {
    (useNotificationsStore as unknown as jest.Mock).mockReturnValue([
      { notificationType: 'notificationCenterCriticalNotification' }
    ]);
    (useNotificationCenterStore as unknown as jest.Mock).mockReturnValue([
      { id: 1 }
    ]);
    (useIsCritAllowedOnCurrentPage as jest.Mock).mockReturnValue(true);

    renderHook(() => useCriticalNotification());

    expect(customNotification).not.toHaveBeenCalled();
  });
});
