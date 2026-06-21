import { renderHook, waitFor } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { getZendeskChatUser } from '../../../../api/getZendeskChatUser';
import { useZendeskAuthToken } from './index';

jest.mock('../../../../api/getZendeskChatUser', () => ({
  getZendeskChatUser: jest.fn()
}));

const getZendeskChatUserMock = getZendeskChatUser as jest.Mock;

describe('useZendeskAuthToken', () => {
  beforeEach(() => {
    useUserStore.setState({ role: 'user' });
  });

  it('returns null when condition is false', async () => {
    const { result } = renderHook(() =>
      useZendeskAuthToken({ condition: false })
    );

    await waitFor(() => expect(result.current).toBeNull());
    expect(getZendeskChatUserMock).not.toHaveBeenCalled();
  });

  it('fetches jwt when condition is true and logged in', async () => {
    getZendeskChatUserMock.mockResolvedValue({ data: { jwt: 'token' } });

    const { result } = renderHook(() =>
      useZendeskAuthToken({ condition: true })
    );

    await waitFor(() => expect(result.current).toEqual('token'));
  });

  it('logs warning when request fails', async () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    getZendeskChatUserMock.mockRejectedValue(new Error('fail'));

    renderHook(() => useZendeskAuthToken({ condition: true }));

    await waitFor(() => expect(warnSpy).toHaveBeenCalled());
    warnSpy.mockRestore();
  });

  it('returns null when jwt is missing', async () => {
    getZendeskChatUserMock.mockResolvedValue({ data: {} });

    const { result } = renderHook(() =>
      useZendeskAuthToken({ condition: true })
    );

    await waitFor(() => expect(result.current).toBeNull());
  });

  it('returns null when response is undefined', async () => {
    getZendeskChatUserMock.mockResolvedValue(undefined);

    const { result } = renderHook(() =>
      useZendeskAuthToken({ condition: true })
    );

    await waitFor(() => expect(result.current).toBeNull());
  });
});
