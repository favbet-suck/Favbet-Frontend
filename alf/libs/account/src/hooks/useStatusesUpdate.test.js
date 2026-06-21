import { renderHook } from '@testing-library/react';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';
import { userActions } from '@namespace/user/src/store';
import { useStatusesUpdate } from './useStatusesUpdate';

jest.mock('@namespace/socket', () => ({
  socketSubscribe: jest.fn(),
  socketUnsubscribe: jest.fn()
}));

const { FETCH_USER_DATA, SET_ACCOUNT_STATUSES } = jest.mocked(userActions);

describe('useStatusesUpdate', () => {
  beforeEach(() => {
    FETCH_USER_DATA.mockReset();
    SET_ACCOUNT_STATUSES.mockReset();
  });

  it('should subscribe to the user statuses changed event on mount', () => {
    renderHook(() => useStatusesUpdate());

    expect(socketSubscribe).toHaveBeenCalledWith({
      name: 'user_statuses_changed',
      types: ['user_statuses_changed'],
      callback: expect.any(Function)
    });
  });

  it('should unsubscribe from the user statuses changed event on unmount', () => {
    const { unmount } = renderHook(() => useStatusesUpdate());

    unmount();

    expect(socketUnsubscribe).toHaveBeenCalledWith('user_statuses_changed');
  });

  it('should handle user statuses change and trigger SET_ACCOUNT_STATUSES action', async () => {
    const statuses = ['status1', 'status2'];

    renderHook(() => useStatusesUpdate());

    const { callback } = socketSubscribe.mock.calls[0][0];

    await callback({ statuses });

    expect(FETCH_USER_DATA).toHaveBeenCalled();
  });

  it('should fetch user data if it is not loaded yet', async () => {
    renderHook(() => useStatusesUpdate());

    const { callback } = socketSubscribe.mock.calls[0][0];

    await callback({ statuses: ['status1'] });

    expect(FETCH_USER_DATA).toHaveBeenCalled();
    expect(SET_ACCOUNT_STATUSES).toHaveBeenCalledWith(['status1']);
  });
});
