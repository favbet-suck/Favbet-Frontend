import type { ElementType, ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import {
  NOTIFICATION_TYPES,
  notificationsActions
} from '@namespace/notifications';
import { setNotificationsPopupStatus } from '../../api/setNotificationsPopupStatus';
import { useHideProfileMenuUnderNotifications } from '../../hooks/useHideProfileMenuUnderNotifications';
import type { NotificationPopupsDetails } from '../../store';
import { notificationCenterActions } from '../../store';
import { NotificationPopup } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    className,
    onClick
  }: {
    children?: ReactNode;
    className?: string;
    onClick?: () => void;
  }) => (
    <div className={className} onClick={onClick}>
      {children}
    </div>
  ),
  Button: ({
    children,
    component: Component,
    ...props
  }: {
    children?: ReactNode;
    component?: ElementType;
  }) => {
    if (Component) {
      return <Component {...props}>{children}</Component>;
    }
    return <button {...props}>{children}</button>;
  },
  AText: ({ children }: { children?: ReactNode }) => <span>{children}</span>
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  LocalizedLink: ({
    children,
    onClick
  }: {
    children?: ReactNode;
    onClick?: () => void;
  }) => (
    <button data-testid="popup-link" onClick={onClick}>
      {children}
    </button>
  ),
  useI18n: jest.fn(() => ({
    t: (key: string) => key
  }))
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({ onClick }: { onClick?: () => void }) => (
    <button data-testid="popup-close" onClick={onClick}>
      icon
    </button>
  )
}));

jest.mock('@namespace/notifications', () => ({
  NOTIFICATION_TYPES: {
    NOTIFICATION_CENTER_POPUPS_NOTIFICATION:
      'notificationCenterPopupsNotification'
  },
  notificationsActions: {
    removeNotification: jest.fn()
  }
}));

jest.mock('../../api/setNotificationsPopupStatus', () => ({
  setNotificationsPopupStatus: jest.fn()
}));

jest.mock('../../hooks/useHideProfileMenuUnderNotifications', () => ({
  useHideProfileMenuUnderNotifications: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useFixScroll: jest.fn()
}));

jest.mock('../../store', () => ({
  notificationCenterActions: {
    SKIP_POPUP_NOTIFICATION: jest.fn()
  }
}));

const { SKIP_POPUP_NOTIFICATION } = notificationCenterActions;

describe('NotificationPopup', () => {
  const useDeviceStoreMock = useDeviceStore as unknown as jest.Mock;
  const removeNotificationMock =
    notificationsActions.removeNotification as jest.Mock;
  const setStatusMock = setNotificationsPopupStatus as jest.Mock;

  const popup: NotificationPopupsDetails = {
    popupId: 11,
    date: 1700000000,
    image: '/img.png',
    mobileImage: '/m-img.png',
    content: 'Popup content',
    actionButtonUrl: '/go',
    actionButtonName: 'popup.cta'
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useDeviceStoreMock.mockReturnValue({ isMobile: false });
  });

  it('renders content and desktop image when not mobile', () => {
    render(<NotificationPopup notificationProps={{ popup }} />);

    expect(screen.getByText('Popup content')).toBeInTheDocument();
    const image = screen.getByAltText('Onboarding popup');
    expect(image).toHaveAttribute('src', '/img.png');
  });

  it('renders mobile image when mobile', () => {
    useDeviceStoreMock.mockReturnValue({ isMobile: true });

    render(<NotificationPopup notificationProps={{ popup }} />);

    const image = screen.getByAltText('Onboarding popup');
    expect(image).toHaveAttribute('src', '/m-img.png');
  });

  it('handles CTA click', () => {
    render(<NotificationPopup notificationProps={{ popup }} />);

    fireEvent.click(screen.getByTestId('popup-link'));

    expect(setStatusMock).toHaveBeenCalledWith(11, 'call_to_action');
    expect(removeNotificationMock).toHaveBeenCalledWith(
      NOTIFICATION_TYPES.NOTIFICATION_CENTER_POPUPS_NOTIFICATION
    );
    expect(SKIP_POPUP_NOTIFICATION).toHaveBeenCalledWith(11);
  });

  it('handles close click', () => {
    render(<NotificationPopup notificationProps={{ popup }} />);

    fireEvent.click(screen.getByTestId('popup-close'));

    expect(setStatusMock).toHaveBeenCalledWith(11, 'close');
    expect(removeNotificationMock).toHaveBeenCalledWith(
      NOTIFICATION_TYPES.NOTIFICATION_CENTER_POPUPS_NOTIFICATION
    );
    expect(SKIP_POPUP_NOTIFICATION).toHaveBeenCalledWith(11);
  });

  it('toggles hide profile menu based on visibility', () => {
    render(<NotificationPopup notificationProps={{ popup }} />);

    expect(useHideProfileMenuUnderNotifications).toHaveBeenCalledWith(true);
  });
});
