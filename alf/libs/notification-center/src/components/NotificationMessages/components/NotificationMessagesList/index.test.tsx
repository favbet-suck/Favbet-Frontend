import type { ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  MessageDetails,
  notificationCenterActions,
  useNotificationCenterStore
} from '../../../../store';
import { prepareFilterForRequest } from '../../../../utils/prepareFilterForRequest';
import { NotificationMessagesList } from './index';

const messageItemProps: Array<Record<string, unknown>> = [];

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
  Button: ({
    children,
    onClick
  }: {
    children?: ReactNode;
    onClick?: () => void;
  }) => (
    <button data-testid="load-more" onClick={onClick}>
      {children}
    </button>
  ),
  EmptyState: ({ text, subText }: { text: string; subText: string }) => (
    <div data-testid="empty-state">
      <div>{text}</div>
      <div>{subText}</div>
    </div>
  ),
  SkeletTable: ({ skeletItems }: { skeletItems?: number }) => (
    <div data-testid="skeleton">{skeletItems}</div>
  )
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: (key: string) => key
  }))
}));

jest.mock('../../../../utils/prepareFilterForRequest', () => ({
  prepareFilterForRequest: jest.fn()
}));

jest.mock('./MessageItem', () => ({
  MessageItem: (props: Record<string, unknown>) => {
    messageItemProps.push(props);
    return <div data-testid="message-item" />;
  }
}));

const LOAD_MORE_MESSAGES = jest.spyOn(
  notificationCenterActions,
  'LOAD_MORE_MESSAGES'
);

describe('NotificationMessagesList', () => {
  const prepareFilterMock = prepareFilterForRequest as jest.Mock;

  const baseStore = {
    messagesListPaginationData: {
      offset: 0,
      initialLimit: 10,
      totalCount: 0
    },
    messages: {
      ids: [],
      data: {}
    },
    isFetchingMessagesList: false,
    isFetchingMoreMessages: false
  };

  const baseFilter = {
    dateOptionId: '90',
    status: 'all',
    category: 'all'
  };

  beforeEach(() => {
    messageItemProps.length = 0;
    useNotificationCenterStore.setState(baseStore);
    prepareFilterMock.mockReturnValue({ prepared: true });
  });

  it('renders skeleton while fetching messages list', () => {
    useNotificationCenterStore.setState({
      ...baseStore,
      isFetchingMessagesList: true
    });

    render(<NotificationMessagesList currentFilter={baseFilter} />);

    expect(screen.getByTestId('skeleton')).toBeInTheDocument();
  });

  it('renders messages and load more button', () => {
    useNotificationCenterStore.setState({
      ...baseStore,
      messagesListPaginationData: {
        offset: 0,
        initialLimit: 10,
        totalCount: 2
      },
      messages: {
        ids: [1, 2],
        data: {
          1: { messageId: 1 } as MessageDetails,
          2: { messageId: 2 } as MessageDetails
        }
      }
    });

    render(<NotificationMessagesList currentFilter={baseFilter} />);

    expect(screen.getAllByTestId('message-item')).toHaveLength(2);
    expect(screen.getByTestId('load-more')).toBeInTheDocument();
  });

  it('loads more messages when button is clicked', () => {
    useNotificationCenterStore.setState({
      ...baseStore,
      messagesListPaginationData: {
        offset: 10,
        initialLimit: 10,
        totalCount: 30
      },
      messages: {
        ids: [1],
        data: { 1: { messageId: 1 } as MessageDetails }
      }
    });

    render(<NotificationMessagesList currentFilter={baseFilter} />);

    fireEvent.click(screen.getByTestId('load-more'));

    expect(LOAD_MORE_MESSAGES).toHaveBeenCalledWith({
      filter: { prepared: true },
      pagination: {
        limit: 10,
        offset: 10
      }
    });
  });
});
