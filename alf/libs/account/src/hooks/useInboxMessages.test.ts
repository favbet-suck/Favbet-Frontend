import { renderHook, waitFor } from '@testing-library/react';
import { FILTER_ALL_VALUE, getDateOptionIdDates } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { getInboxCounter } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import { MESSAGE_TYPES } from '../constants';
import { mailBoxActions, useMailBoxStore } from '../store/mailBox';
import { useInboxMessages } from './useInboxMessages';

jest.mock('@namespace/common', () => ({
  FILTER_ALL_VALUE: 'all',
  REDIRECT_PARAM: 'redirect=',
  getDateOptionIdDates: jest.fn(),
  useFilter: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('@namespace/user', () => ({
  getInboxCounter: jest.fn()
}));

jest.mock('./useGetMessages', () => ({
  useGetMessages: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => ({
  ...jest.requireActual('@namespace/user/src/store'),
  userActions: {
    SET_MESSAGES_COUNT: jest.fn()
  }
}));

jest.mock('../store/mailBox', () => ({
  ...jest.requireActual('../store/mailBox'),
  mailBoxActions: {
    SET_SELECTED_INBOX_MESSAGES: jest.fn(),
    SET_INBOX_MESSAGES_LIST: jest.fn(),
    DELETE_MESSAGES: jest.fn(),
    CHECK_UNREAD: jest.fn(),
    SET_TOTAL_PAGES: jest.fn()
  }
}));

const {
  SET_SELECTED_INBOX_MESSAGES,
  SET_INBOX_MESSAGES_LIST,
  DELETE_MESSAGES,
  CHECK_UNREAD,
  SET_TOTAL_PAGES
} = jest.mocked(mailBoxActions);

const SET_MESSAGES_COUNT = jest.mocked(
  jest.requireMock('@namespace/user/src/store').userActions.SET_MESSAGES_COUNT
);

describe('useInboxMessages', () => {
  const mockF = {
    getFormats: jest.fn(() => ({
      API: 'yyyy-MM-dd',
      API_WITH_TIME: 'yyyy-MM-dd HH:mm:ss'
    })),
    getDateTime: jest.fn(() => ({
      startOf: jest.fn(() => ({
        minus: jest.fn(() => ({
          toFormat: jest.fn(() => '2023-01-01')
        }))
      })),
      plus: jest.fn(() => ({
        toFormat: jest.fn(() => '2024-01-01')
      })),
      toMillis: jest.fn(() => 1000000),
      toJSDate: jest.fn(() => new Date('2023-06-15'))
    }))
  };

  const mockFilter = {
    pageSize: 10,
    currentPage: 1,
    activePage: 1,
    startDate: '2023-01-01',
    endDate: '2024-01-01',
    dateOptionId: FILTER_ALL_VALUE
  };

  const mockSetPage = jest.fn();
  const mockOnFilterChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    useUserStore.setState({ id: 123 });
    useDeviceStore.setState({ isMobile: false });
    useMailBoxStore.setState({
      inboxMessages: [],
      inboxMessagesList: [],
      selectedInboxMessages: [],
      isSelectedAllInboxMessages: false
    });

    (useI18n as jest.Mock).mockReturnValue({ f: mockF });
    (getInboxCounter as jest.Mock).mockResolvedValue(5);

    const { useFilter } = jest.requireMock('@namespace/common');
    useFilter.mockReturnValue({
      filter: mockFilter,
      setPage: mockSetPage,
      onFilterChange: mockOnFilterChange
    });
  });

  it('should initialize with default filter and call useGetMessages', () => {
    const { result } = renderHook(() => useInboxMessages());

    expect(result.current.filter).toEqual(mockFilter);
    expect(result.current.setPage).toBe(mockSetPage);
  });

  it('should skip fetching when skipFetching is true', () => {
    const { useGetMessages } = jest.requireMock('./useGetMessages');

    renderHook(() => useInboxMessages({ skipFetching: true }));

    expect(useGetMessages).toHaveBeenCalledWith({ skip: true });
  });

  it('should handle filter change with dateOptionId', () => {
    const mockStartDate = { toFormat: jest.fn(() => '2023-01-01') };
    const mockEndDate = { toFormat: jest.fn(() => '2023-12-31') };

    (getDateOptionIdDates as jest.Mock).mockReturnValue({
      startDate: mockStartDate,
      endDate: mockEndDate
    });

    const { result } = renderHook(() => useInboxMessages());

    result.current.onFilterChange({ value: 'last30days' });

    expect(getDateOptionIdDates).toHaveBeenCalledWith('last30days');
    expect(mockOnFilterChange).toHaveBeenCalledWith({
      dateOptionId: 'last30days',
      startDate: '2023-01-01',
      endDate: '2023-12-31'
    });
  });

  it('should handle filter change without dateOptionId', () => {
    const { result } = renderHook(() => useInboxMessages());

    result.current.onFilterChange({ customField: 'value' });

    expect(mockOnFilterChange).toHaveBeenCalledWith({ customField: 'value' });
  });

  it('should toggle select all messages', () => {
    useMailBoxStore.setState({
      inboxMessagesList: [
        {
          id: 1,
          subject: 'Subject 1',
          fromUser: 'admin',
          messageText: 'Message 1',
          read: false,
          type: 'inbox',
          messageDate: '2023-06-15 10:00:00'
        },
        {
          id: 2,
          subject: 'Subject 2',
          fromUser: 'admin',
          messageText: 'Message 2',
          read: false,
          type: 'inbox',
          messageDate: '2023-06-16 10:00:00'
        }
      ],
      isSelectedAllInboxMessages: false
    });

    const { result } = renderHook(() => useInboxMessages());

    result.current.toggleSelectAll();

    expect(SET_SELECTED_INBOX_MESSAGES).toHaveBeenCalledWith([1, 2]);
  });

  it('should deselect all when toggling from selected state', () => {
    useMailBoxStore.setState({
      inboxMessagesList: [
        {
          id: 1,
          subject: 'Subject 1',
          fromUser: 'admin',
          messageText: 'Message 1',
          read: false,
          type: 'inbox',
          messageDate: '2023-06-15 10:00:00'
        },
        {
          id: 2,
          subject: 'Subject 2',
          fromUser: 'admin',
          messageText: 'Message 2',
          read: false,
          type: 'inbox',
          messageDate: '2023-06-16 10:00:00'
        }
      ],
      isSelectedAllInboxMessages: true
    });

    const { result } = renderHook(() => useInboxMessages());

    result.current.toggleSelectAll();

    expect(SET_SELECTED_INBOX_MESSAGES).toHaveBeenCalledWith([]);
  });

  it('should delete selected messages and update count', async () => {
    useMailBoxStore.setState({
      selectedInboxMessages: [1, 2]
    });
    (DELETE_MESSAGES as jest.Mock).mockResolvedValue(undefined);

    const { result } = renderHook(() => useInboxMessages());

    await result.current.onDelete();

    await waitFor(() => {
      expect(DELETE_MESSAGES).toHaveBeenCalledWith(
        123,
        [1, 2],
        MESSAGE_TYPES.INBOX
      );
      expect(getInboxCounter).toHaveBeenCalledWith(123);
      expect(SET_MESSAGES_COUNT).toHaveBeenCalledWith(5);
    });
  });

  it('should mark selected messages as unread and update count', async () => {
    useMailBoxStore.setState({
      selectedInboxMessages: [1, 2]
    });
    (CHECK_UNREAD as jest.Mock).mockResolvedValue(undefined);

    const { result } = renderHook(() => useInboxMessages());

    await result.current.onSetUnread();

    await waitFor(() => {
      expect(CHECK_UNREAD).toHaveBeenCalledWith(123, [1, 2]);
      expect(getInboxCounter).toHaveBeenCalledWith(123);
      expect(SET_MESSAGES_COUNT).toHaveBeenCalledWith(5);
    });
  });

  it('should cleanup on unmount', () => {
    const { unmount } = renderHook(() => useInboxMessages());

    unmount();

    expect(SET_INBOX_MESSAGES_LIST).toHaveBeenCalledWith([]);
    expect(SET_TOTAL_PAGES).toHaveBeenCalledWith(1);
  });

  it('should filter messages by date when dateOptionId is not FILTER_ALL_VALUE', () => {
    const mockMessages = [
      {
        id: 1,
        dtSesent: '2023-06-15 10:00:00',
        text: 'Message 1',
        subject: 'Subject 1',
        fromUser: 'admin',
        messageText: 'Message 1',
        read: false,
        type: 'inbox'
      },
      {
        id: 2,
        dtSesent: '2023-06-20 10:00:00',
        text: 'Message 2',
        subject: 'Subject 2',
        fromUser: 'admin',
        messageText: 'Message 2',
        read: false,
        type: 'inbox'
      }
    ];

    useMailBoxStore.setState({
      inboxMessages: mockMessages
    });

    const { useFilter } = jest.requireMock('@namespace/common');
    useFilter.mockReturnValue({
      filter: {
        ...mockFilter,
        dateOptionId: 'last30days',
        startDate: '2023-06-01',
        endDate: '2023-06-30'
      },
      setPage: mockSetPage,
      onFilterChange: mockOnFilterChange
    });

    renderHook(() => useInboxMessages());

    expect(SET_INBOX_MESSAGES_LIST).toHaveBeenCalled();
  });

  it('should handle empty inbox messages', () => {
    useMailBoxStore.setState({
      inboxMessages: []
    });

    renderHook(() => useInboxMessages());

    expect(SET_INBOX_MESSAGES_LIST).toHaveBeenCalledWith([]);
  });

  it('should paginate messages correctly', () => {
    const mockMessages = Array.from({ length: 25 }, (_, i) => ({
      id: i + 1,
      dtSesent: `2023-06-${String(i + 1).padStart(2, '0')} 10:00:00`,
      text: `Message ${i + 1}`,
      subject: `Subject ${i + 1}`,
      fromUser: 'admin',
      messageText: `Message ${i + 1}`,
      read: false,
      type: 'inbox'
    }));

    useMailBoxStore.setState({
      inboxMessages: mockMessages
    });

    const { useFilter } = jest.requireMock('@namespace/common');
    useFilter.mockReturnValue({
      filter: {
        ...mockFilter,
        currentPage: 2,
        pageSize: 10
      },
      setPage: mockSetPage,
      onFilterChange: mockOnFilterChange
    });

    renderHook(() => useInboxMessages());

    expect(SET_TOTAL_PAGES).toHaveBeenCalledWith(3);
  });
});
