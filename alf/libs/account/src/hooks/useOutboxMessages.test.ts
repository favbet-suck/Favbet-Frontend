import { renderHook } from '@testing-library/react';
import { FILTER_ALL_VALUE, getDateOptionIdDates } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { getOutboxMessages } from '../api/mailBox';
import { MESSAGE_TYPES } from '../constants';
import { mailBoxActions, useMailBoxStore } from '../store/mailBox';
import { useOutboxMessages } from './useOutboxMessages';

jest.mock('@namespace/common', () => ({
  FILTER_ALL_VALUE: 'all',
  REDIRECT_PARAM: 'redirect=',
  getDateOptionIdDates: jest.fn(),
  useFilter: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('../api/mailBox', () => ({
  getOutboxMessages: jest.fn()
}));

jest.mock('../store/mailBox', () => ({
  ...jest.requireActual('../store/mailBox'),
  mailBoxActions: {
    FETCH_MESSAGES: jest.fn(),
    SET_SELECTED_OUTBOX_MESSAGES: jest.fn(),
    SET_OUTBOX_MESSAGES_LIST: jest.fn(),
    DELETE_MESSAGES: jest.fn(),
    SET_TOTAL_PAGES: jest.fn()
  }
}));

const {
  FETCH_MESSAGES,
  SET_SELECTED_OUTBOX_MESSAGES,
  SET_OUTBOX_MESSAGES_LIST,
  DELETE_MESSAGES,
  SET_TOTAL_PAGES
} = jest.mocked(mailBoxActions);

describe('useOutboxMessages', () => {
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
      outboxMessages: [],
      outboxMessagesList: [],
      selectedOutboxMessages: [],
      isSelectedAllOutboxMessages: false
    });

    (useI18n as jest.Mock).mockReturnValue({ f: mockF });
    (getOutboxMessages as jest.Mock).mockResolvedValue([]);

    const { useFilter } = jest.requireMock('@namespace/common');
    useFilter.mockReturnValue({
      filter: mockFilter,
      setPage: mockSetPage,
      onFilterChange: mockOnFilterChange
    });
  });

  it('should initialize with default filter', () => {
    const { result } = renderHook(() => useOutboxMessages());

    expect(result.current.filter).toEqual(mockFilter);
    expect(result.current.setPage).toBe(mockSetPage);
  });

  it('should fetch outbox messages on mount when userId is set', () => {
    renderHook(() => useOutboxMessages());

    expect(FETCH_MESSAGES).toHaveBeenCalledWith(
      getOutboxMessages,
      123,
      MESSAGE_TYPES.OUTBOX
    );
  });

  it('should not fetch outbox messages when userId is not set', () => {
    useUserStore.setState({ id: 0 });

    renderHook(() => useOutboxMessages());

    expect(FETCH_MESSAGES).not.toHaveBeenCalled();
  });

  it('should handle filter change with dateOptionId', () => {
    const mockStartDate = { toFormat: jest.fn(() => '2023-01-01') };
    const mockEndDate = { toFormat: jest.fn(() => '2023-12-31') };

    (getDateOptionIdDates as jest.Mock).mockReturnValue({
      startDate: mockStartDate,
      endDate: mockEndDate
    });

    const { result } = renderHook(() => useOutboxMessages());

    result.current.onFilterChange({ value: 'last30days' });

    expect(getDateOptionIdDates).toHaveBeenCalledWith('last30days');
    expect(mockOnFilterChange).toHaveBeenCalledWith({
      dateOptionId: 'last30days',
      startDate: '2023-01-01',
      endDate: '2023-12-31'
    });
  });

  it('should handle filter change without dateOptionId', () => {
    const { result } = renderHook(() => useOutboxMessages());

    result.current.onFilterChange({ customField: 'value' });

    expect(mockOnFilterChange).toHaveBeenCalledWith({ customField: 'value' });
  });

  it('should toggle select all messages', () => {
    useMailBoxStore.setState({
      outboxMessagesList: [
        {
          id: 1,
          subject: 'Subject 1',
          fromUser: 'admin',
          messageText: 'Message 1',
          read: false,
          type: 'outbox',
          messageDate: '2023-06-15 10:00:00'
        },
        {
          id: 2,
          subject: 'Subject 2',
          fromUser: 'admin',
          messageText: 'Message 2',
          read: false,
          type: 'outbox',
          messageDate: '2023-06-16 10:00:00'
        }
      ],
      isSelectedAllOutboxMessages: false
    });

    const { result } = renderHook(() => useOutboxMessages());

    result.current.toggleSelectAll();

    expect(SET_SELECTED_OUTBOX_MESSAGES).toHaveBeenCalledWith([1, 2]);
  });

  it('should deselect all when toggling from selected state', () => {
    useMailBoxStore.setState({
      outboxMessagesList: [
        {
          id: 1,
          subject: 'Subject 1',
          fromUser: 'admin',
          messageText: 'Message 1',
          read: false,
          type: 'outbox',
          messageDate: '2023-06-15 10:00:00'
        }
      ],
      isSelectedAllOutboxMessages: true
    });

    const { result } = renderHook(() => useOutboxMessages());

    result.current.toggleSelectAll();

    expect(SET_SELECTED_OUTBOX_MESSAGES).toHaveBeenCalledWith([]);
  });

  it('should delete selected messages', () => {
    useMailBoxStore.setState({
      selectedOutboxMessages: [1, 2]
    });

    const { result } = renderHook(() => useOutboxMessages());

    result.current.onDelete();

    expect(DELETE_MESSAGES).toHaveBeenCalledWith(
      123,
      [1, 2],
      MESSAGE_TYPES.OUTBOX
    );
  });

  it('should cleanup on unmount', () => {
    const { unmount } = renderHook(() => useOutboxMessages());

    unmount();

    expect(SET_OUTBOX_MESSAGES_LIST).toHaveBeenCalledWith([]);
    expect(SET_TOTAL_PAGES).toHaveBeenCalledWith(1);
  });

  it('should filter messages by date when dateOptionId is not FILTER_ALL_VALUE', () => {
    const mockMessages = [
      {
        id: 1,
        dtSesent: '2023-06-15 10:00:00',
        subject: 'Subject 1',
        fromUser: 'admin',
        messageText: 'Message 1',
        read: false,
        type: 'outbox'
      },
      {
        id: 2,
        dtSesent: '2023-06-20 10:00:00',
        subject: 'Subject 2',
        fromUser: 'admin',
        messageText: 'Message 2',
        read: false,
        type: 'outbox'
      }
    ];

    useMailBoxStore.setState({
      outboxMessages: mockMessages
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

    renderHook(() => useOutboxMessages());

    expect(SET_OUTBOX_MESSAGES_LIST).toHaveBeenCalled();
  });

  it('should handle empty outbox messages', () => {
    useMailBoxStore.setState({
      outboxMessages: []
    });

    renderHook(() => useOutboxMessages());

    expect(SET_OUTBOX_MESSAGES_LIST).toHaveBeenCalledWith([]);
  });

  it('should paginate messages correctly', () => {
    const mockMessages = Array.from({ length: 25 }, (_, i) => ({
      id: i + 1,
      dtSesent: `2023-06-${String(i + 1).padStart(2, '0')} 10:00:00`,
      subject: `Subject ${i + 1}`,
      fromUser: 'admin',
      messageText: `Message ${i + 1}`,
      read: false,
      type: 'outbox'
    }));

    useMailBoxStore.setState({
      outboxMessages: mockMessages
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

    renderHook(() => useOutboxMessages());

    expect(SET_TOTAL_PAGES).toHaveBeenCalledWith(3);
  });

  it('should return all mailBox state properties', () => {
    useMailBoxStore.setState({
      outboxMessages: [],
      outboxMessagesList: [],
      selectedOutboxMessages: [1, 2],
      isSelectedAllOutboxMessages: true
    });

    const { result } = renderHook(() => useOutboxMessages());

    expect(result.current.outboxMessages).toEqual([]);
    expect(result.current.outboxMessagesList).toEqual([]);
    expect(result.current.selectedOutboxMessages).toEqual([1, 2]);
    expect(result.current.isSelectedAllOutboxMessages).toBe(true);
  });
});
