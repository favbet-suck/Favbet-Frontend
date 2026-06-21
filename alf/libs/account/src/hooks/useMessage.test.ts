import { renderHook, waitFor } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { MESSAGE_TYPES } from '../constants';
import { mailBoxActions, useMailBoxStore } from '../store/mailBox';
import { useMessage } from './useMessage';

jest.mock('@namespace/user/src/store', () => ({
  ...jest.requireActual('@namespace/user/src/store'),
  userActions: {
    SET_MESSAGES_COUNT: jest.fn()
  }
}));

jest.mock('../store/mailBox', () => ({
  ...jest.requireActual('../store/mailBox'),
  mailBoxActions: {
    FETCH_MESSAGE: jest.fn(),
    SELECT_INBOX_MESSAGE: jest.fn(),
    SELECT_OUTBOX_MESSAGE: jest.fn(),
    DELETE_MESSAGES: jest.fn(),
    CHECK_UNREAD: jest.fn(),
    CHECK_READ: jest.fn()
  }
}));

const {
  FETCH_MESSAGE,
  SELECT_INBOX_MESSAGE,
  SELECT_OUTBOX_MESSAGE,
  DELETE_MESSAGES,
  CHECK_UNREAD,
  CHECK_READ
} = jest.mocked(mailBoxActions);

const SET_MESSAGES_COUNT = jest.mocked(
  jest.requireMock('@namespace/user/src/store').userActions.SET_MESSAGES_COUNT
);

describe('useMessage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useUserStore.setState({ id: 123, counters: { messagesCount: 5 } });
    useMailBoxStore.setState({
      selectedInboxMessages: [],
      selectedOutboxMessages: [],
      inboxMessages: [],
      messageDetails: {}
    });
  });

  it('should return message details and methods', () => {
    const messageDetails = {
      id: 1,
      subject: 'Test',
      messageText: 'Test message',
      type: MESSAGE_TYPES.INBOX
    };
    useMailBoxStore.setState({ messageDetails });

    const { result } = renderHook(() => useMessage(1, MESSAGE_TYPES.INBOX));

    expect(result.current.message).toEqual(messageDetails);
    expect(result.current.selectMessage).toBeInstanceOf(Function);
    expect(result.current.deleteMessage).toBeInstanceOf(Function);
    expect(result.current.checkAsUnread).toBeInstanceOf(Function);
    expect(result.current.checkAsRead).toBeInstanceOf(Function);
    expect(result.current.getMessage).toBeInstanceOf(Function);
  });

  it('should select inbox message', () => {
    useMailBoxStore.setState({
      messageDetails: { type: MESSAGE_TYPES.INBOX }
    });

    const { result } = renderHook(() => useMessage(1, MESSAGE_TYPES.INBOX));

    result.current.selectMessage();

    expect(SELECT_INBOX_MESSAGE).toHaveBeenCalledWith(1);
    expect(SELECT_OUTBOX_MESSAGE).not.toHaveBeenCalled();
  });

  it('should select outbox message', () => {
    useMailBoxStore.setState({
      messageDetails: { type: MESSAGE_TYPES.OUTBOX }
    });

    const { result } = renderHook(() => useMessage(2, MESSAGE_TYPES.OUTBOX));

    result.current.selectMessage();

    expect(SELECT_OUTBOX_MESSAGE).toHaveBeenCalledWith(2);
    expect(SELECT_INBOX_MESSAGE).not.toHaveBeenCalled();
  });

  it('should check if message is selected in inbox', () => {
    useMailBoxStore.setState({
      selectedInboxMessages: [1, 2, 3],
      messageDetails: { type: MESSAGE_TYPES.INBOX }
    });

    const { result } = renderHook(() => useMessage(2, MESSAGE_TYPES.INBOX));

    expect(result.current.isSelected).toBe(true);
  });

  it('should check if message is not selected in inbox', () => {
    useMailBoxStore.setState({
      selectedInboxMessages: [1, 3],
      messageDetails: { type: MESSAGE_TYPES.INBOX }
    });

    const { result } = renderHook(() => useMessage(2, MESSAGE_TYPES.INBOX));

    expect(result.current.isSelected).toBe(false);
  });

  it('should check if message is selected in outbox', () => {
    useMailBoxStore.setState({
      selectedOutboxMessages: [5, 6],
      messageDetails: { type: MESSAGE_TYPES.OUTBOX }
    });

    const { result } = renderHook(() => useMessage(5, MESSAGE_TYPES.OUTBOX));

    expect(result.current.isSelected).toBe(true);
  });

  it('should delete inbox message and decrement count if unread', () => {
    useMailBoxStore.setState({
      messageDetails: { type: MESSAGE_TYPES.INBOX },
      inboxMessages: [
        {
          id: 1,
          subject: 'Test',
          fromUser: 'admin',
          messageText: 'Test',
          read: false,
          type: 'inbox'
        }
      ]
    });

    const { result } = renderHook(() => useMessage(1, MESSAGE_TYPES.INBOX));

    result.current.deleteMessage();

    expect(DELETE_MESSAGES).toHaveBeenCalledWith(123, [1], MESSAGE_TYPES.INBOX);
    expect(SET_MESSAGES_COUNT).toHaveBeenCalledWith(4);
  });

  it('should delete inbox message and not decrement count if read', () => {
    useMailBoxStore.setState({
      messageDetails: { type: MESSAGE_TYPES.INBOX },
      inboxMessages: [
        {
          id: 1,
          subject: 'Test',
          fromUser: 'admin',
          messageText: 'Test',
          read: true,
          type: 'inbox'
        }
      ]
    });

    const { result } = renderHook(() => useMessage(1, MESSAGE_TYPES.INBOX));

    result.current.deleteMessage();

    expect(DELETE_MESSAGES).toHaveBeenCalledWith(123, [1], MESSAGE_TYPES.INBOX);
    expect(SET_MESSAGES_COUNT).not.toHaveBeenCalled();
  });

  it('should delete outbox message without affecting count', () => {
    useMailBoxStore.setState({
      messageDetails: { type: MESSAGE_TYPES.OUTBOX }
    });

    const { result } = renderHook(() => useMessage(2, MESSAGE_TYPES.OUTBOX));

    result.current.deleteMessage();

    expect(DELETE_MESSAGES).toHaveBeenCalledWith(
      123,
      [2],
      MESSAGE_TYPES.OUTBOX
    );
    expect(SET_MESSAGES_COUNT).not.toHaveBeenCalled();
  });

  it('should mark message as unread and increment count', async () => {
    (CHECK_UNREAD as jest.Mock).mockResolvedValue(undefined);

    const { result } = renderHook(() => useMessage(1, MESSAGE_TYPES.INBOX));

    await result.current.checkAsUnread();

    await waitFor(() => {
      expect(CHECK_UNREAD).toHaveBeenCalledWith(123, [1]);
      expect(SET_MESSAGES_COUNT).toHaveBeenCalledWith(6);
    });
  });

  it('should mark inbox message as read and decrement count', async () => {
    (CHECK_READ as jest.Mock).mockResolvedValue(undefined);
    useMailBoxStore.setState({
      messageDetails: { type: MESSAGE_TYPES.INBOX }
    });

    const { result } = renderHook(() => useMessage(1, MESSAGE_TYPES.INBOX));

    await result.current.checkAsRead();

    await waitFor(() => {
      expect(CHECK_READ).toHaveBeenCalledWith(123, [1]);
      expect(SET_MESSAGES_COUNT).toHaveBeenCalledWith(4);
    });
  });

  it('should mark outbox message as read without affecting count', async () => {
    (CHECK_READ as jest.Mock).mockResolvedValue(undefined);
    useMailBoxStore.setState({
      messageDetails: { type: MESSAGE_TYPES.OUTBOX }
    });

    const { result } = renderHook(() => useMessage(2, MESSAGE_TYPES.OUTBOX));

    await result.current.checkAsRead();

    await waitFor(() => {
      expect(CHECK_READ).toHaveBeenCalledWith(123, [2]);
      expect(SET_MESSAGES_COUNT).not.toHaveBeenCalled();
    });
  });

  it('should fetch message', async () => {
    (FETCH_MESSAGE as jest.Mock).mockResolvedValue({
      id: 1,
      subject: 'Test'
    });

    const { result } = renderHook(() => useMessage(1, MESSAGE_TYPES.INBOX));

    await result.current.getMessage();

    await waitFor(() => {
      expect(FETCH_MESSAGE).toHaveBeenCalledWith(123, 1);
    });
  });

  it('should handle string messageId', () => {
    useMailBoxStore.setState({
      messageDetails: { type: MESSAGE_TYPES.INBOX }
    });

    const { result } = renderHook(() => useMessage('42', MESSAGE_TYPES.INBOX));

    result.current.selectMessage();

    expect(SELECT_INBOX_MESSAGE).toHaveBeenCalledWith('42');
  });

  it('should handle null messageId', () => {
    useMailBoxStore.setState({
      messageDetails: { type: MESSAGE_TYPES.INBOX }
    });

    const { result } = renderHook(() => useMessage(null, MESSAGE_TYPES.INBOX));

    expect(result.current.message).toEqual({ type: MESSAGE_TYPES.INBOX });
    expect(result.current.isSelected).toBe(false);
  });

  it('should use messageType from messageDetails if not provided', () => {
    useMailBoxStore.setState({
      messageDetails: { type: MESSAGE_TYPES.OUTBOX },
      selectedOutboxMessages: [1]
    });

    const { result } = renderHook(() => useMessage(1));

    expect(result.current.isSelected).toBe(true);
  });
});
