import { renderHook } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { useAuthorizedCallback } from './index';

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirect='
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({ login: '/login' }))
}));

jest.mock('@namespace/router', () => ({
  useNavigate: jest.fn(() => jest.fn()),
  useDynamicAuthRouterReplacer: jest.fn(() => (route: string) => route)
}));

describe('useAuthorizedCallback', () => {
  it('should call callback when user is logged in', () => {
    useUserStore.setState({
      id: 123,
      role: 'user',
      userInfoLoaded: true
    });

    const mockCallback = jest.fn();
    const { result } = renderHook(() => useAuthorizedCallback(mockCallback));

    result.current();

    expect(mockCallback).toHaveBeenCalledTimes(1);
  });

  it('should not call callback when user is not logged in', () => {
    useUserStore.setState({
      id: 0,
      role: '',
      userInfoLoaded: true
    });

    const mockCallback = jest.fn();
    const { result } = renderHook(() => useAuthorizedCallback(mockCallback));

    result.current();

    expect(mockCallback).not.toHaveBeenCalled();
  });

  it('should work without callback provided', () => {
    useUserStore.setState({
      id: 123,
      role: 'user',
      userInfoLoaded: true
    });

    const { result } = renderHook(() => useAuthorizedCallback());

    expect(() => result.current()).not.toThrow();
  });
});
