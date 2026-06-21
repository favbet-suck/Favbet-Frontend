import type { ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { useFetchNotificationsList } from '../../hooks';
import {
  notificationCenterActions,
  NotificationDetails,
  useNotificationCenterStore
} from '../../store';
import { NotificationsList } from './index';

const onClickOutsideHandlers: Array<() => void> = [];

jest.mock('@alf/uikit', () => ({
  Box: ({
    children,
    'data-role': dataRole,
    className
  }: {
    children?: ReactNode;
    'data-role'?: string;
    className?: string;
  }) => (
    <div data-role={dataRole} className={className}>
      {children}
    </div>
  ),
  useOnClickOutside: (handler: () => void) => {
    onClickOutsideHandlers.push(handler);
  }
}));

jest.mock('@namespace/common', () => ({
  InfiniteLoader: ({
    children,
    onLoadMore,
    isLoading
  }: {
    children?: ReactNode;
    onLoadMore?: () => void;
    isLoading?: boolean;
  }) => (
    <div data-testid="infinite-loader" data-loading={String(isLoading)}>
      <button data-testid="load-more" onClick={onLoadMore}>
        load more
      </button>
      {children}
    </div>
  )
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('../../hooks', () => ({
  useFetchNotificationsList: jest.fn()
}));

jest.mock('../EmptyState', () => ({
  EmptyState: () => <div data-testid="empty-state" />
}));

jest.mock('../Notification', () => ({
  Notification: ({
    notification
  }: {
    notification: { notificationId: number };
  }) => <div data-testid="notification-item">{notification.notificationId}</div>
}));

jest.mock('../NotificationListHeader', () => ({
  NotificationListHeader: ({ count }: { count: number }) => (
    <div data-testid="list-header">{count}</div>
  )
}));

const SET_IS_NOTIFICATIONS_LIST_OPENED = jest.spyOn(
  notificationCenterActions,
  'SET_IS_NOTIFICATIONS_LIST_OPENED'
);

describe('NotificationsList', () => {
  const useDeviceStoreMock = useDeviceStore as unknown as jest.Mock;
  const useFetchNotificationsListMock =
    useFetchNotificationsList as unknown as jest.Mock;

  const bellRef = { current: document.createElement('div') };

  beforeEach(() => {
    jest.clearAllMocks();
    onClickOutsideHandlers.length = 0;
    useNotificationCenterStore.setState({
      notifications: [],
      isLoadingNotifications: false,
      isNotificationsListOpened: false
    });
    useFetchNotificationsListMock.mockReturnValue({
      loadMore: jest.fn(),
      requestError: false
    });
    useDeviceStoreMock.mockReturnValue({ isDesktop: true });
    document.body.style.overflow = '';
  });

  it('renders empty state when there are no notifications', () => {
    render(
      <NotificationsList bellRef={bellRef} isNeedNotificationCounter={true} />
    );

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
  });

  it('renders notifications list with items and header count', () => {
    useNotificationCenterStore.setState({
      notifications: [
        { notificationId: 1 } as NotificationDetails,
        { notificationId: 2 } as NotificationDetails
      ],
      isLoadingNotifications: false,
      isNotificationsListOpened: true
    });

    render(
      <NotificationsList bellRef={bellRef} isNeedNotificationCounter={true} />
    );

    expect(screen.getByTestId('infinite-loader')).toBeInTheDocument();
    expect(screen.getAllByTestId('notification-item')).toHaveLength(2);
    expect(screen.getByTestId('list-header')).toHaveTextContent('2');
  });

  it('calls loadMore from InfiniteLoader', () => {
    const loadMore = jest.fn();
    useNotificationCenterStore.setState({
      notifications: [{ notificationId: 1 } as NotificationDetails],
      isLoadingNotifications: false,
      isNotificationsListOpened: true
    });
    useFetchNotificationsListMock.mockReturnValue({
      loadMore,
      requestError: false
    });

    render(
      <NotificationsList bellRef={bellRef} isNeedNotificationCounter={true} />
    );

    fireEvent.click(screen.getByTestId('load-more'));
    expect(loadMore).toHaveBeenCalledTimes(1);
  });

  it('closes list on click outside handler', () => {
    render(
      <NotificationsList bellRef={bellRef} isNeedNotificationCounter={true} />
    );

    expect(onClickOutsideHandlers).toHaveLength(1);
    onClickOutsideHandlers[0]();

    expect(SET_IS_NOTIFICATIONS_LIST_OPENED).toHaveBeenCalledWith(false);
  });

  it('locks body scroll on mobile when list is opened', () => {
    useDeviceStoreMock.mockReturnValue({ isDesktop: false });
    useNotificationCenterStore.setState({
      notifications: [],
      isLoadingNotifications: false,
      isNotificationsListOpened: true
    });

    const { unmount } = render(
      <NotificationsList bellRef={bellRef} isNeedNotificationCounter={true} />
    );

    expect(document.body.style.overflow).toBe('hidden');

    unmount();

    expect(document.body.style.overflow).toBe('auto');
  });
});
