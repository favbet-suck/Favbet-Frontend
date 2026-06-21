import { render, screen } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useIsCritAllowedOnCurrentPage } from '../../hooks';
import { useCriticalNotification } from '../../hooks/useCriticalNotification';
import { usePopupsNotification } from '../../hooks/usePopupsNotification';
import { NotificationDetails, useNotificationCenterStore } from '../../store';
import { NotificationCenter } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('../../hooks', () => ({
  useIsCritAllowedOnCurrentPage: jest.fn()
}));

jest.mock('../../hooks/useCriticalNotification', () => ({
  useCriticalNotification: jest.fn()
}));

jest.mock('../../hooks/usePopupsNotification', () => ({
  usePopupsNotification: jest.fn()
}));

jest.mock('../BellNotificationIcon', () => ({
  BellNotificationIcon: () => <div data-testid="bell-icon" />
}));

jest.mock('../NotificationsList', () => ({
  NotificationsList: () => <div data-testid="notifications-list" />
}));

describe('NotificationCenter', () => {
  const useOtherSettingsMock = useOtherSettings as jest.Mock;
  const useIsCritAllowedOnCurrentPageMock =
    useIsCritAllowedOnCurrentPage as jest.Mock;

  beforeEach(() => {
    useOtherSettingsMock.mockReturnValue({ isNotificationCenterEnabled: true });
    useNotificationCenterStore.setState({
      isNotificationsListOpened: false,
      criticalNotifications: []
    });
    useIsCritAllowedOnCurrentPageMock.mockReturnValue(true);
  });

  it('renders null when notification center is disabled', () => {
    useOtherSettingsMock.mockReturnValue({
      isNotificationCenterEnabled: false
    });

    const { container } = render(<NotificationCenter />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders bell icon when enabled', () => {
    render(<NotificationCenter />);

    expect(screen.getByTestId('bell-icon')).toBeInTheDocument();
  });

  it('renders notifications list when opened and no criticals', () => {
    useNotificationCenterStore.setState({
      isNotificationsListOpened: true,
      criticalNotifications: []
    });

    render(<NotificationCenter />);

    expect(screen.getByTestId('notifications-list')).toBeInTheDocument();
  });

  it('does not render list when opened and criticals exist and allowed', () => {
    useNotificationCenterStore.setState({
      isNotificationsListOpened: true,
      criticalNotifications: [{ notificationId: 1 } as NotificationDetails]
    });
    useIsCritAllowedOnCurrentPageMock.mockReturnValue(true);

    render(<NotificationCenter />);

    expect(screen.queryByTestId('notifications-list')).not.toBeInTheDocument();
  });

  it('renders list when opened and criticals exist but not allowed', () => {
    useNotificationCenterStore.setState({
      isNotificationsListOpened: true,
      criticalNotifications: [{ notificationId: 1 } as NotificationDetails]
    });
    useIsCritAllowedOnCurrentPageMock.mockReturnValue(false);

    render(<NotificationCenter />);

    expect(screen.getByTestId('notifications-list')).toBeInTheDocument();
  });

  it('invokes critical and popup hooks', () => {
    render(<NotificationCenter />);

    expect(useCriticalNotification).toHaveBeenCalled();
    expect(usePopupsNotification).toHaveBeenCalled();
  });
});
