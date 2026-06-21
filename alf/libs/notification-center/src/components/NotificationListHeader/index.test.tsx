import type { ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { notificationCenterActions } from '../../store';
import { NotificationListHeader } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    onClick,
    className,
    'data-role': dataRole
  }: {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
    'data-role'?: string;
  }) => (
    <div data-role={dataRole} className={className} onClick={onClick}>
      {children}
    </div>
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
    <span data-role={dataRole} className={className}>
      {children}
    </span>
  )
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: (key: string) => key
  }))
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({
    'data-role': dataRole,
    onClick
  }: {
    'data-role'?: string;
    onClick?: () => void;
  }) => (
    <button data-role={dataRole} onClick={onClick}>
      icon
    </button>
  )
}));

const setIsNotificationsListOpenedSpy = jest.spyOn(
  notificationCenterActions,
  'SET_IS_NOTIFICATIONS_LIST_OPENED'
);

describe('NotificationListHeader', () => {
  const useDeviceStoreMock = useDeviceStore as unknown as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    useDeviceStoreMock.mockReturnValue({ isMobile: false });
  });

  it('renders header title', () => {
    render(<NotificationListHeader count={0} />);

    expect(screen.getByText('web.notifications.header')).toBeInTheDocument();
  });

  it('shows counter when enabled and count > 0', () => {
    render(
      <NotificationListHeader count={3} isNeedNotificationCounter={true} />
    );

    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('does not show counter when disabled or count is 0', () => {
    const { rerender, queryByText } = render(
      <NotificationListHeader count={0} isNeedNotificationCounter={true} />
    );

    expect(queryByText('0')).not.toBeInTheDocument();

    rerender(
      <NotificationListHeader count={2} isNeedNotificationCounter={false} />
    );
    expect(queryByText('2')).not.toBeInTheDocument();
  });

  it('renders back icon and toggles list on mobile', () => {
    useDeviceStoreMock.mockReturnValue({ isMobile: true });

    const { container } = render(<NotificationListHeader count={1} />);

    const backButton = container.querySelector(
      'button[data-role="notifications-list-header"]'
    );
    expect(backButton).toBeInTheDocument();

    if (backButton) {
      fireEvent.click(backButton);
    }

    expect(setIsNotificationsListOpenedSpy).toHaveBeenCalledTimes(1);
    expect(setIsNotificationsListOpenedSpy).toHaveBeenCalledWith(
      expect.any(Function)
    );
  });
});
