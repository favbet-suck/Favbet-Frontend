import { act, renderHook, waitFor } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { getUserSenderAuth } from '../../../../api/getUserSenderAuth';
import { useSenderAuthToken } from './index';

jest.mock('../../../../api/getUserSenderAuth', () => ({
  getUserSenderAuth: jest.fn()
}));

const getUserSenderAuthMock = getUserSenderAuth as jest.Mock;

describe('useSenderAuthToken', () => {
  beforeEach(() => {
    useUserStore.setState({ partnerId: 'partner' });
  });

  it('returns null when not logged in', async () => {
    useUserStore.setState({ role: 'guest' });

    const { result } = renderHook(() => useSenderAuthToken());

    await act(async () => {
      await Promise.resolve();
    });
    await waitFor(() => expect(result.current).toBeNull());
    expect(getUserSenderAuthMock).not.toHaveBeenCalled();
  });

  it('fetches auth token when logged in', async () => {
    useUserStore.setState({ role: 'user' });
    getUserSenderAuthMock.mockResolvedValue({
      response: { key: 'token' }
    });

    const { result } = renderHook(() => useSenderAuthToken());

    await waitFor(() =>
      expect(getUserSenderAuthMock).toHaveBeenCalledWith({
        partnerId: 'partner'
      })
    );
    await act(async () => {
      await Promise.resolve();
    });
    await waitFor(() => expect(result.current).toEqual('token'));
  });

  it('logs warning when request fails', async () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    useUserStore.setState({ role: 'user' });
    getUserSenderAuthMock.mockRejectedValue(new Error('fail'));

    renderHook(() => useSenderAuthToken());

    await waitFor(() => expect(warnSpy).toHaveBeenCalled());
    warnSpy.mockRestore();
  });

  it('returns null when senderAuth is missing', async () => {
    useUserStore.setState({ role: 'user' });
    getUserSenderAuthMock.mockResolvedValue({ response: {} });

    const { result } = renderHook(() => useSenderAuthToken());

    await waitFor(() => expect(result.current).toBeNull());
  });

  it('returns null when response is undefined', async () => {
    useUserStore.setState({ role: 'user' });
    getUserSenderAuthMock.mockResolvedValue(undefined);

    const { result } = renderHook(() => useSenderAuthToken());

    await waitFor(() => expect(result.current).toBeNull());
  });
});
