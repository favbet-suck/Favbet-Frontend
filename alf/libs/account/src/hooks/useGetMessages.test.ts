import { renderHook, waitFor } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import { getInboxMessages } from '../api/mailBox';
import { mailBoxActions } from '../store/mailBox';
import { useGetMessages } from './useGetMessages';

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirect='
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(() => ({
    isNotificationCenterEnabled: false
  }))
}));

jest.mock('../api/mailBox', () => ({
  getInboxMessages: jest.fn()
}));

jest.mock('../store/mailBox', () => ({
  mailBoxActions: {
    SET_INBOX_MESSAGES: jest.fn()
  }
}));

jest.mock('@namespace/user/src/store', () => ({
  ...jest.requireActual('@namespace/user/src/store'),
  userActions: {
    SET_MESSAGES_COUNT: jest.fn()
  }
}));

const { SET_INBOX_MESSAGES } = jest.mocked(mailBoxActions);
const SET_MESSAGES_COUNT = jest.mocked(
  jest.requireMock('@namespace/user/src/store').userActions.SET_MESSAGES_COUNT
);

describe('useGetMessages', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useUserStore.setState({ id: 123 });
    (useOtherSettings as jest.Mock).mockReturnValue({
      isNotificationCenterEnabled: false
    });
  });

  it('should fetch and update inbox messages on mount', async () => {
    (getInboxMessages as jest.Mock).mockResolvedValue({
      list: [{ id: 1, text: 'Message 1' }],
      new: 5
    });

    renderHook(() => useGetMessages());

    await waitFor(() => {
      expect(getInboxMessages).toHaveBeenCalledWith(123);
      expect(SET_INBOX_MESSAGES).toHaveBeenCalledWith([
        { id: 1, text: 'Message 1' }
      ]);
      expect(SET_MESSAGES_COUNT).toHaveBeenCalledWith(5);
    });
  });

  it('should not fetch when skip is true', async () => {
    (getInboxMessages as jest.Mock).mockResolvedValue({
      list: [],
      new: 0
    });

    renderHook(() => useGetMessages({ skip: true }));

    await waitFor(() => {
      expect(getInboxMessages).not.toHaveBeenCalled();
    });
  });

  it('should not fetch when userId is not set', async () => {
    useUserStore.setState({ id: 0 });
    (getInboxMessages as jest.Mock).mockResolvedValue({
      list: [],
      new: 0
    });

    renderHook(() => useGetMessages());

    await waitFor(() => {
      expect(getInboxMessages).not.toHaveBeenCalled();
    });
  });

  it('should not fetch when notification center is enabled', async () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      isNotificationCenterEnabled: true
    });
    (getInboxMessages as jest.Mock).mockResolvedValue({
      list: [],
      new: 0
    });

    renderHook(() => useGetMessages());

    await waitFor(() => {
      expect(getInboxMessages).not.toHaveBeenCalled();
    });
  });

  it('should handle error when fetching messages', async () => {
    const consoleErrorSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    (getInboxMessages as jest.Mock).mockRejectedValue(
      new Error('Fetch failed')
    );

    renderHook(() => useGetMessages());

    await waitFor(() => {
      expect(consoleErrorSpy).toHaveBeenCalledWith(new Error('Fetch failed'));
    });

    consoleErrorSpy.mockRestore();
  });

  it('should handle empty response', async () => {
    (getInboxMessages as jest.Mock).mockResolvedValue({});

    renderHook(() => useGetMessages());

    await waitFor(() => {
      expect(SET_INBOX_MESSAGES).toHaveBeenCalledWith([]);
      expect(SET_MESSAGES_COUNT).toHaveBeenCalledWith(undefined);
    });
  });
});
