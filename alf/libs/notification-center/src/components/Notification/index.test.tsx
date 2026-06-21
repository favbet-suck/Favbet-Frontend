import type { ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import type { NotificationDetails } from '../../store';
import { notificationCenterActions } from '../../store';
import { Notification } from './index';
import { useGetMoreInfoAction } from './useGetMoreInfoAction';

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    onClick,
    'data-role': dataRole,
    className
  }: {
    children: ReactNode;
    onClick?: () => void;
    'data-role'?: string;
    className?: string;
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

jest.mock('@namespace/icons2', () => ({
  Icon: ({
    onClick,
    'data-role': dataRole,
    name
  }: {
    onClick?: () => void;
    'data-role'?: string;
    name?: string;
  }) => (
    <button data-role={dataRole} data-name={name} onClick={onClick}>
      icon
    </button>
  )
}));

jest.mock('@namespace/i18n', () => {
  const nowMs = Date.UTC(2025, 0, 15);
  const formatDate = (dateMs: number) => {
    const date = new Date(dateMs);
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    return `${day}.${month}`;
  };

  return {
    useI18n: jest.fn(() => ({
      t: (key: string) => key,
      f: {
        getFormats: () => ({ dd_MM: 'dd_MM' }),
        getDateTime: ({ date }: { date?: number } = {}) => ({
          toFormat: () => formatDate(date ?? nowMs)
        })
      }
    }))
  };
});

jest.mock('../../constants', () => ({
  MESSAGE_ICON_BY_TYPE: {
    promo: 'default-promo-icon'
  }
}));

jest.mock('./useGetMoreInfoAction', () => ({
  useGetMoreInfoAction: jest.fn()
}));

const READ_NOTIFICATION = jest.spyOn(
  notificationCenterActions,
  'READ_NOTIFICATION'
);

const SET_IS_NOTIFICATIONS_LIST_OPENED = jest.spyOn(
  notificationCenterActions,
  'SET_IS_NOTIFICATIONS_LIST_OPENED'
);

describe('Notification', () => {
  const useGetMoreInfoActionMock = useGetMoreInfoAction as jest.Mock;

  const baseNotification: NotificationDetails = {
    notificationId: 7,
    date: Math.floor(Date.UTC(2025, 0, 15) / 1000),
    notificationText: 'Hello',
    category: 'promo',
    importance: 'high',
    messageId: 101,
    notificationUrl: null
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useGetMoreInfoActionMock.mockReturnValue(null);
  });

  it('renders today label when notification date is today', () => {
    render(<Notification notification={baseNotification} />);

    expect(
      screen.getByText('web.notifications.today.datelabel')
    ).toBeInTheDocument();
  });

  it('renders formatted date when notification date is not today', () => {
    render(
      <Notification
        notification={{
          ...baseNotification,
          date: Math.floor(Date.UTC(2025, 0, 14) / 1000)
        }}
      />
    );

    expect(screen.getByText('14.01')).toBeInTheDocument();
  });

  it('uses custom icon when provided', () => {
    const { container } = render(
      <Notification
        notification={baseNotification}
        customIcons={{ promo: 'custom-promo-icon' }}
      />
    );

    const icon = container.querySelector('[data-role="notification-promo"]');
    expect(icon).toBeInTheDocument();
    if (!icon) {
      return;
    }
    expect(icon).toHaveAttribute('data-name', 'custom-promo-icon');
  });

  it('uses default icon when custom icon is not provided', () => {
    const { container } = render(
      <Notification notification={baseNotification} />
    );

    const icon = container.querySelector('[data-role="notification-promo"]');
    expect(icon).toBeInTheDocument();
    if (!icon) {
      return;
    }
    expect(icon).toHaveAttribute('data-name', 'default-promo-icon');
  });

  it('handles more info click and closes list', () => {
    const moreInfoAction = jest.fn();
    useGetMoreInfoActionMock.mockReturnValue(moreInfoAction);

    const { container } = render(
      <Notification notification={baseNotification} />
    );

    const wrapper = container.querySelector('[data-role="notification"]');
    expect(wrapper).toBeInTheDocument();
    if (wrapper) {
      fireEvent.click(wrapper);
    }

    expect(READ_NOTIFICATION).toHaveBeenCalledWith(7);
    expect(moreInfoAction).toHaveBeenCalled();
    expect(SET_IS_NOTIFICATIONS_LIST_OPENED).toHaveBeenCalledWith(false);
    expect(
      screen.getByText('web.notifications.moreinfo.btn')
    ).toBeInTheDocument();
  });

  it('closes notification without triggering more info', () => {
    const { container } = render(
      <Notification notification={baseNotification} />
    );

    const closeButton = container.querySelector(
      '[data-role="notification-close"]'
    );
    expect(closeButton).toBeInTheDocument();
    if (closeButton) {
      fireEvent.click(closeButton);
    }

    expect(READ_NOTIFICATION).toHaveBeenCalledWith(7);
    expect(SET_IS_NOTIFICATIONS_LIST_OPENED).not.toHaveBeenCalled();
  });
});
