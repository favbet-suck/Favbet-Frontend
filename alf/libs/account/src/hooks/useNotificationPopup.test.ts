import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue
} from '@namespace/helpers';
import { useMatchPaths } from '@namespace/router';
import { MESSAGE_IMPORTANCE } from '../constants';
import { mailBoxActions, useMailBoxStore } from '../store/mailBox';
import { useInboxMessages } from './useInboxMessages';
import { useNotificationPopup } from './useNotificationPopup';

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirect='
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  getLocalStorageValue: jest.fn(),
  setLocalStorageValue: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    READ_CRITICAL_MESSAGE: 'readCriticalMessage'
  }
}));

jest.mock('@namespace/router', () => ({
  useMatchPaths: jest.fn()
}));

jest.mock('./useInboxMessages', () => ({
  useInboxMessages: jest.fn()
}));

jest.mock('../store/mailBox', () => ({
  ...jest.requireActual('../store/mailBox'),
  mailBoxActions: {
    SET_IMPORTANT_MESSAGE: jest.fn()
  }
}));

const SET_IMPORTANT_MESSAGE = jest.mocked(mailBoxActions.SET_IMPORTANT_MESSAGE);

describe('useNotificationPopup', () => {
  const mockInboxMessages = [
    {
      id: 1,
      subject: 'Test 1',
      fromUser: 'admin',
      messageText: 'Message 1',
      read: false,
      type: 'inbox',
      importance: MESSAGE_IMPORTANCE.CRITICAL
    },
    {
      id: 2,
      subject: 'Test 2',
      fromUser: 'admin',
      messageText: 'Message 2',
      read: true,
      type: 'inbox',
      importance: MESSAGE_IMPORTANCE.CRITICAL
    },
    {
      id: 3,
      subject: 'Test 3',
      fromUser: 'admin',
      messageText: 'Message 3',
      read: false,
      type: 'inbox',
      importance: 1
    }
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    useMailBoxStore.setState({ isImportantMessage: false });

    (useOtherSettings as jest.Mock).mockReturnValue({
      routesWithDisabledCriticalNotifications: []
    });
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: []
    });
    (getLocalStorageValue as jest.Mock).mockReturnValue(null);
    (useMatchPaths as jest.Mock).mockReturnValue(false);
  });

  it('should return empty important messages when no critical messages', () => {
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: []
    });

    const { result } = renderHook(() => useNotificationPopup(true));

    expect(result.current.importantMessages).toEqual([]);
  });

  it('should filter and sort critical unread messages', () => {
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: mockInboxMessages
    });

    const { result } = renderHook(() => useNotificationPopup(true));

    expect(result.current.importantMessages).toEqual([
      {
        id: 1,
        subject: 'Test 1',
        fromUser: 'admin',
        messageText: 'Message 1',
        read: false,
        type: 'inbox',
        importance: MESSAGE_IMPORTANCE.CRITICAL
      }
    ]);
  });

  it('should sort important messages by id descending', () => {
    const messages = [
      {
        id: 5,
        subject: 'Test 5',
        fromUser: 'admin',
        messageText: 'Message 5',
        read: false,
        type: 'inbox',
        importance: MESSAGE_IMPORTANCE.CRITICAL
      },
      {
        id: 10,
        subject: 'Test 10',
        fromUser: 'admin',
        messageText: 'Message 10',
        read: false,
        type: 'inbox',
        importance: MESSAGE_IMPORTANCE.CRITICAL
      },
      {
        id: 7,
        subject: 'Test 7',
        fromUser: 'admin',
        messageText: 'Message 7',
        read: false,
        type: 'inbox',
        importance: MESSAGE_IMPORTANCE.CRITICAL
      }
    ];

    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: messages
    });

    const { result } = renderHook(() => useNotificationPopup(true));

    expect(result.current.importantMessages[0].id).toBe(10);
    expect(result.current.importantMessages[1].id).toBe(7);
    expect(result.current.importantMessages[2].id).toBe(5);
  });

  it('should set important message to true when conditions are met', () => {
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: [mockInboxMessages[0]]
    });
    (getLocalStorageValue as jest.Mock).mockReturnValue(null);
    (useMatchPaths as jest.Mock).mockReturnValue(false);

    renderHook(() => useNotificationPopup(true));

    expect(SET_IMPORTANT_MESSAGE).toHaveBeenCalledWith(true);
  });

  it('should not notify when header is not visible', () => {
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: [mockInboxMessages[0]]
    });

    renderHook(() => useNotificationPopup(false));

    expect(SET_IMPORTANT_MESSAGE).toHaveBeenCalledWith(false);
  });

  it('should not notify when no important messages', () => {
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: []
    });

    renderHook(() => useNotificationPopup(true));

    expect(SET_IMPORTANT_MESSAGE).toHaveBeenCalledWith(false);
  });

  it('should not notify when lastMessage exists in localStorage', () => {
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: [mockInboxMessages[0]]
    });
    (getLocalStorageValue as jest.Mock).mockReturnValue(1);

    renderHook(() => useNotificationPopup(true));

    expect(SET_IMPORTANT_MESSAGE).toHaveBeenCalledWith(false);
  });

  it('should not notify when path is not allowed', () => {
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: [mockInboxMessages[0]]
    });
    (useMatchPaths as jest.Mock).mockReturnValue(true);

    renderHook(() => useNotificationPopup(true));

    expect(SET_IMPORTANT_MESSAGE).toHaveBeenCalledWith(false);
  });

  it('should set important message to false when path is not allowed', () => {
    (useMatchPaths as jest.Mock).mockReturnValue(true);

    renderHook(() => useNotificationPopup(true));

    expect(SET_IMPORTANT_MESSAGE).toHaveBeenCalledWith(false);
  });

  it('should handle onClose callback', () => {
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: [mockInboxMessages[0]]
    });

    const { result } = renderHook(() => useNotificationPopup(true));

    result.current.onClose();

    expect(setLocalStorageValue).toHaveBeenCalledWith(
      LOCAL_STORAGE_KEYS.READ_CRITICAL_MESSAGE,
      1
    );
    expect(SET_IMPORTANT_MESSAGE).toHaveBeenCalledWith(false);
  });

  it('should return current isImportantMessage state from store', () => {
    useMailBoxStore.setState({ isImportantMessage: true });
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: []
    });

    const { result } = renderHook(() => useNotificationPopup(true));

    expect(result.current.isImportantMessage).toBe(true);
  });

  it('should skip fetching messages in useInboxMessages', () => {
    renderHook(() => useNotificationPopup(true));

    expect(useInboxMessages).toHaveBeenCalledWith({ skipFetching: true });
  });

  it('should handle empty routesWithDisabledCriticalNotifications', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      routesWithDisabledCriticalNotifications: []
    });
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: [mockInboxMessages[0]]
    });

    renderHook(() => useNotificationPopup(true));

    expect(useMatchPaths).toHaveBeenCalledWith([], { end: false });
  });

  it('should handle undefined inboxMessages', () => {
    (useInboxMessages as jest.Mock).mockReturnValue({
      inboxMessages: undefined
    });

    const { result } = renderHook(() => useNotificationPopup(true));

    expect(result.current.importantMessages).toEqual([]);
  });
});
