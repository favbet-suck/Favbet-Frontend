import { renderHook, waitFor } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { getWebimInfo } from '../../api/getWebimInfo';
import { useGetWebimInfo } from './index';

jest.mock('../../api/getWebimInfo', () => ({
  getWebimInfo: jest.fn()
}));

const getWebimInfoMock = getWebimInfo as jest.Mock;

describe('useGetWebimInfo', () => {
  it('does not request data when guest mode or account missing', () => {
    useUserStore.setState({ role: 'user' });

    renderHook(() => useGetWebimInfo(true, 'account'));
    renderHook(() => useGetWebimInfo(false, ''));

    expect(getWebimInfoMock).not.toHaveBeenCalled();
  });

  it('sets webim data when logged in', async () => {
    useUserStore.setState({ role: 'user' });
    getWebimInfoMock.mockResolvedValue({ response: { foo: 'bar' } });

    const { result } = renderHook(() => useGetWebimInfo(false, 'acc'));

    await waitFor(() =>
      expect(result.current.webimData).toEqual({ foo: 'bar' })
    );
  });

  it('does not set data when not logged in', async () => {
    useUserStore.setState({ role: 'guest' });

    const { result } = renderHook(() => useGetWebimInfo(false, 'acc'));

    await waitFor(() => expect(result.current.webimData).toBeUndefined());
    expect(getWebimInfoMock).not.toHaveBeenCalled();
  });

  it('logs error on failure', async () => {
    useUserStore.setState({ role: 'user' });
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    getWebimInfoMock.mockRejectedValue(new Error('fail'));

    renderHook(() => useGetWebimInfo(false, 'acc'));

    await waitFor(() => expect(logSpy).toHaveBeenCalled());
    logSpy.mockRestore();
  });
});
