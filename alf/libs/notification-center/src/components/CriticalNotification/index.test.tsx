import type { ReactNode } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import {
  NOTIFICATION_TYPES,
  notificationsActions
} from '@namespace/notifications';
import { useHideProfileMenuUnderNotifications } from '../../hooks/useHideProfileMenuUnderNotifications';
import {
  notificationCenterActions,
  NotificationDetails,
  useNotificationCenterStore
} from '../../store';
import { useGetMoreInfoAction } from '../Notification/useGetMoreInfoAction';
import { CriticalNotification } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    'data-role': dataRole,
    onClick,
    className
  }: {
    children: ReactNode;
    'data-role'?: string;
    onClick?: () => void;
    className?: string;
  }) => (
    <div data-role={dataRole} className={className} onClick={onClick}>
      {children}
    </div>
  ),
  Button: ({
    children,
    'data-role': dataRole,
    onClick,
    className
  }: {
    children: ReactNode;
    'data-role'?: string;
    onClick?: () => void;
    className?: string;
  }) => (
    <button data-role={dataRole} className={className} onClick={onClick}>
      {children}
    </button>
  ),
  AText: ({
    children,
    'data-role': dataRole,
    className
  }: {
    children: ReactNode;
    'data-role'?: string;
    className?: string;
  }) => (
    <div data-role={dataRole} className={className}>
      {children}
    </div>
  )
}));

jest.mock('@namespace/common', () => ({
  useFixScroll: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: (key: string) => key
  }))
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({
    onClick,
    'data-role': dataRole
  }: {
    onClick?: () => void;
    'data-role'?: string;
  }) =>
    onClick ? (
      <button data-role={dataRole} onClick={onClick}>
        icon
      </button>
    ) : (
      <span data-role={dataRole}>icon</span>
    )
}));

jest.mock('@namespace/notifications', () => ({
  NOTIFICATION_TYPES: {
    NOTIFICATION_CENTER_CRITICAL_NOTIFICATION:
      'notificationCenterCriticalNotification'
  },
  notificationsActions: {
    removeNotification: jest.fn()
  }
}));

jest.mock('../../hooks/useHideProfileMenuUnderNotifications', () => ({
  useHideProfileMenuUnderNotifications: jest.fn()
}));

jest.mock('../Notification/useGetMoreInfoAction', () => ({
  useGetMoreInfoAction: jest.fn()
}));

const READ_NOTIFICATION = jest.spyOn(
  notificationCenterActions,
  'READ_NOTIFICATION'
);

const SKIP_NOTIFICATION = jest.spyOn(
  notificationCenterActions,
  'SKIP_NOTIFICATION'
);

describe('CriticalNotification', () => {
  const removeNotificationMock =
    notificationsActions.removeNotification as jest.Mock;
  const useGetMoreInfoActionMock = useGetMoreInfoAction as jest.Mock;

  const setCriticalNotifications = (value: NotificationDetails[]) => {
    useNotificationCenterStore.setState({ criticalNotifications: value });
  };

  beforeEach(() => {
    jest.clearAllMocks();
    setCriticalNotifications([
      {
        notificationId: 10,
        notificationText: 'Critical text'
      } as NotificationDetails
    ]);
    useGetMoreInfoActionMock.mockReturnValue(null);
  });

  it('renders notification text and overlay by default', () => {
    const { container } = render(<CriticalNotification />);

    expect(screen.getByText('Critical text')).toBeInTheDocument();
    expect(
      container.querySelector('[data-role="critical-notification-overlay"]')
    ).toBeInTheDocument();
  });

  it('removes notification when there are no critical notifications', () => {
    setCriticalNotifications([]);

    render(<CriticalNotification />);

    expect(removeNotificationMock).toHaveBeenCalledWith(
      NOTIFICATION_TYPES.NOTIFICATION_CENTER_CRITICAL_NOTIFICATION
    );
    expect(useHideProfileMenuUnderNotifications).toHaveBeenCalledWith(false);
  });

  it('skips notification when overlay or close icon is clicked', () => {
    const { container } = render(<CriticalNotification />);

    const overlay = container.querySelector(
      '[data-role="critical-notification-overlay"]'
    );
    const closeButton = container.querySelector(
      '[data-role="critical-notification-close"]'
    );

    expect(overlay).toBeInTheDocument();
    expect(closeButton).toBeInTheDocument();

    if (overlay) {
      fireEvent.click(overlay);
    }
    if (closeButton) {
      fireEvent.click(closeButton);
    }

    expect(SKIP_NOTIFICATION).toHaveBeenCalledWith(10);
  });

  it('reads notification and triggers more info action', () => {
    const moreInfoAction = jest.fn();
    useGetMoreInfoActionMock.mockReturnValue(moreInfoAction);

    const { container } = render(<CriticalNotification />);

    const moreInfoButton = container.querySelector(
      '[data-role="critical-notification-button"]'
    );
    expect(moreInfoButton).toBeInTheDocument();
    if (moreInfoButton) {
      fireEvent.click(moreInfoButton);
    }

    expect(READ_NOTIFICATION).toHaveBeenCalledWith(10);
    expect(moreInfoAction).toHaveBeenCalled();
  });

  it('auto-skips notification after hideDelay', () => {
    jest.useFakeTimers();

    render(
      <CriticalNotification
        notificationProps={{ settings: { hideDelay: 500 } }}
      />
    );

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(SKIP_NOTIFICATION).toHaveBeenCalledWith(10);
    jest.useRealTimers();
  });
});
