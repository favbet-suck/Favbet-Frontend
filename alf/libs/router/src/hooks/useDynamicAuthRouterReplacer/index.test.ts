import { renderHook } from '@testing-library/react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { useDynamicAuthRouterReplacer } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(),
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  addSlashToPathEnd: jest.fn((path: string) =>
    path.endsWith('/') ? path : `${path}/`
  ),
  getLocalStorageValue: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    USER_PREVIOUSLY_WAS_LOGGED_IN_MARKER: 'user_marker'
  }
}));

const useGeneralRoutesMock = useGeneralRoutes as jest.Mock;
const useOtherSettingsMock = useOtherSettings as jest.Mock;
const getLocalStorageValueMock = getLocalStorageValue as jest.Mock;

describe('useDynamicAuthRouterReplacer', () => {
  beforeEach(() => {
    useGeneralRoutesMock.mockReturnValue({
      login: '/login',
      register: '/register'
    });
    useOtherSettingsMock.mockReturnValue({
      allowDynamicAuthRouteReplace: true
    });
    getLocalStorageValueMock.mockReturnValue(false);
  });

  const setup = () => renderHook(() => useDynamicAuthRouterReplacer());

  it('returns initial route when replacement is disabled', () => {
    useOtherSettingsMock.mockReturnValue({
      allowDynamicAuthRouteReplace: false
    });

    const { result } = setup();

    expect(result.current('/login')).toBe('/login/');
  });

  it('replaces register with login when user was logged in', () => {
    getLocalStorageValueMock.mockReturnValue(true);

    const { result } = setup();

    expect(result.current('/register')).toBe('/login/');
  });

  it('replaces login with register when user was not logged in', () => {
    getLocalStorageValueMock.mockReturnValue(false);

    const { result } = setup();

    expect(result.current('/login')).toBe('/register/');
  });

  it('keeps initial route when it does not match auth routes', () => {
    getLocalStorageValueMock.mockReturnValue(true);

    const { result } = setup();

    expect(result.current('/profile')).toBe('/profile/');
  });

  it('reads previous login marker from local storage', () => {
    const { result } = setup();
    result.current('/login');

    expect(getLocalStorageValueMock).toHaveBeenCalledWith(
      LOCAL_STORAGE_KEYS.USER_PREVIOUSLY_WAS_LOGGED_IN_MARKER
    );
  });
});
