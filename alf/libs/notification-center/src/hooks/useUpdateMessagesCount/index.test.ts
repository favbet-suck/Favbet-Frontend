import { renderHook } from '@testing-library/react';
import { userActions } from '@namespace/user/src/store';
import { getUnreadMessagesCount } from '../../api/getUnreadMessagesCount';
import { useNotificationCenterStore } from '../../store';
import { useUpdateMessagesCount } from './index';

const SET_MESSAGES_COUNT = jest.spyOn(userActions, 'SET_MESSAGES_COUNT');

jest.mock('../../api/getUnreadMessagesCount', () => ({
  getUnreadMessagesCount: jest.fn()
}));

const mockGetUnreadMessagesCount = getUnreadMessagesCount as jest.Mock;

describe('useUpdateMessagesCount', () => {
  beforeEach(() => {
    useNotificationCenterStore.setState({
      messageDetails: {},
      messages: {}
    });
  });

  it('should call getUnreadMessagesCount and SET_COUNTERS on mount', async () => {
    mockGetUnreadMessagesCount.mockResolvedValue({ messagesCount: 5 });

    renderHook(() => useUpdateMessagesCount());

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(mockGetUnreadMessagesCount).toHaveBeenCalled();
    expect(SET_MESSAGES_COUNT).toHaveBeenCalledWith(5);
  });

  it('should update when messages change', async () => {
    mockGetUnreadMessagesCount.mockResolvedValue({ messagesCount: 3 });

    const { rerender } = renderHook(() => useUpdateMessagesCount());

    // Initial call
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(mockGetUnreadMessagesCount).toHaveBeenCalledTimes(1);

    // Update messages
    useNotificationCenterStore.setState({
      messageDetails: {},
      messages: { ids: [1, 2], data: {} }
    });

    rerender();
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(mockGetUnreadMessagesCount).toHaveBeenCalledTimes(2);
  });
});
