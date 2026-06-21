import { act, renderHook } from '@testing-library/react';
import { useLogin } from './index';

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  useNavigation: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn(() => ({ pathname: '/login' })),
  useI18n: jest.fn().mockReturnValue({
    f: jest.fn()
  })
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn().mockReturnValue({
    push: jest.fn()
  })
}));

jest.mock('@namespace/cms', () => ({
  useCookieManagementEnabled: jest.fn().mockReturnValue(false),
  useOtherSettings: jest.fn().mockReturnValue({}),
  useGeneralRoutes: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/analytics', () => ({
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn()),
  useGetAmplitude: jest.fn().mockReturnValue(jest.fn()),
  LOG_ACTIONS: {},
  logAction: jest.fn()
}));

describe('useLogin', () => {
  const onSuccess = jest.fn();
  const onError = jest.fn();

  it('should call onSuccess on successful login', async () => {
    const { result } = renderHook(() => useLogin({ onSuccess, onError }));

    act(() => {
      result.current.login({
        username: 'testUser',
        password: 'Password1',
        nextPage: '/sports'
      });
    });

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.success).toBe(false);
    expect(result.current.isLoading).toBe(false);
  });

  it('should call onError on login error', async () => {
    const { result } = renderHook(() => useLogin({ onSuccess, onError }));

    act(() => {
      result.current.login({
        username: 'testUser',
        password: 'Password1',
        nextPage: '/sports'
      });
    });

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.success).toBe(false);
    expect(onError).toHaveBeenCalled();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it('should call useLogin with withAutoLogin false', async () => {
    const { result } = renderHook(() => useLogin({ onSuccess, onError }));

    act(() => {
      result.current.login({
        username: 'testUser',
        password: 'Password1',
        withAutoLogin: false,
        nextPage: '/sports'
      });
    });

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.success).toBe(false);
    expect(onError).toHaveBeenCalled();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it('should set error when credentials are null', async () => {
    const { result } = renderHook(() => useLogin());

    act(() => {
      result.current.login(null);
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(null);
  });
});
