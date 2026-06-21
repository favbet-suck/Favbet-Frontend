import { renderHook, waitFor } from '@testing-library/react';
import { asyncAttempt } from '@namespace/helpers';
import { useUserStore } from '@namespace/user/src/store';
import { useFreshChatUserData } from './useFreshChatUserData';

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn(),
  getSessionStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {},
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

const asyncAttemptMock = asyncAttempt as jest.Mock;

describe('useFreshChatUserData', () => {
  it('returns empty object when not logged in', async () => {
    useUserStore.setState({ role: 'guest' });

    const { result } = renderHook(() => useFreshChatUserData());

    await waitFor(() => expect(result.current).toEqual({}));
  });

  it('returns user data when logged in', async () => {
    useUserStore.setState({ role: 'user' });
    asyncAttemptMock.mockResolvedValue([null, { data: { foo: 'bar' } }]);

    const { result } = renderHook(() => useFreshChatUserData());

    await waitFor(() =>
      expect(result.current).toEqual({ data: { foo: 'bar' } })
    );
  });

  it('logs warning when asyncAttempt fails', async () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    useUserStore.setState({ role: 'user' });
    asyncAttemptMock.mockResolvedValue([new Error('fail'), undefined]);

    renderHook(() => useFreshChatUserData());

    await waitFor(() => expect(warnSpy).toHaveBeenCalled());
    warnSpy.mockRestore();
  });
});
