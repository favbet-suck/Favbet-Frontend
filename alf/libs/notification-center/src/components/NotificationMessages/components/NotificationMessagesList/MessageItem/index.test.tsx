import type { ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useHistory } from '@namespace/router';
import {
  MessageDetails,
  notificationCenterActions,
  NotificationDetails,
  useNotificationCenterStore
} from '../../../../../store';
import { MessageItem } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    onClick,
    className,
    'data-role': dataRole
  }: {
    children?: ReactNode;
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
    children?: ReactNode;
    'data-role'?: string;
    className?: string;
  }) => (
    <span data-role={dataRole} className={className}>
      {children}
    </span>
  )
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    f: {
      getFormats: () => ({ MESSAGES_NEW: 'MESSAGES_NEW' }),
      getDateTime: ({ date }: { date?: number } = {}) => ({
        toFormat: () => `formatted-${date}`
      })
    }
  }))
}));

jest.mock('@namespace/icons2', () => ({
  Icon: ({
    'data-role': dataRole,
    name
  }: {
    'data-role'?: string;
    name?: string;
  }) => (
    <div data-role={dataRole} data-name={name}>
      icon
    </div>
  )
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('../../../../../constants', () => ({
  MESSAGE_ICON_BY_TYPE: {
    promo: 'default-promo-icon'
  },
  UNREAD_MESSAGE_TYPE: 'unread'
}));

const REMOVE_NOTIFICATION_BY_MESSAGE_ID = jest.spyOn(
  notificationCenterActions,
  'REMOVE_NOTIFICATION_BY_MESSAGE_ID'
);

describe('MessageItem', () => {
  const useDeviceStoreMock = useDeviceStore as unknown as jest.Mock;
  const useGeneralRoutesMock = useGeneralRoutes as jest.Mock;
  const useHistoryMock = useHistory as jest.Mock;

  const pushMock = jest.fn();

  const baseData: MessageDetails = {
    messageId: 10,
    date: 1700000000,
    title: 'Message title',
    status: 'read',
    category: 'promo',
    paContent: ''
  };

  beforeEach(() => {
    useNotificationCenterStore.setState({ notifications: [] });
    useDeviceStoreMock.mockReturnValue({ isDesktop: true });
    useGeneralRoutesMock.mockReturnValue({ messagePreview: '/messages' });
    useHistoryMock.mockReturnValue({ push: pushMock });
  });

  it('renders title and formatted date', () => {
    render(<MessageItem data={baseData} />);

    expect(screen.getByText('Message title')).toBeInTheDocument();
    expect(screen.getAllByText('formatted-1700000000000')).toHaveLength(2);
  });

  it('uses custom icon when provided', () => {
    const { container } = render(
      <MessageItem data={baseData} customIcons={{ promo: 'custom-icon' }} />
    );

    const icon = container.querySelector('[data-role="message-icon"]');
    expect(icon).toBeInTheDocument();
    if (!icon) {
      return;
    }
    expect(icon).toHaveAttribute('data-name', 'custom-icon');
  });

  it('uses default icon when custom icon is not provided', () => {
    const { container } = render(<MessageItem data={baseData} />);

    const icon = container.querySelector('[data-role="message-icon"]');
    expect(icon).toBeInTheDocument();
    if (!icon) {
      return;
    }
    expect(icon).toHaveAttribute('data-name', 'default-promo-icon');
  });

  it('navigates to message and removes notification when matching', () => {
    useNotificationCenterStore.setState({
      notifications: [{ messageId: 10 } as NotificationDetails]
    });

    const { container } = render(<MessageItem data={baseData} />);
    const details = container.querySelector(
      '[data-role="message-details-btn"]'
    );

    expect(details).toBeInTheDocument();
    if (details) {
      fireEvent.click(details);
    }

    expect(pushMock).toHaveBeenCalledWith('/messages/10');
    expect(REMOVE_NOTIFICATION_BY_MESSAGE_ID).toHaveBeenCalledWith(10);
  });
});
