import { renderHook } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { USER_ROLES } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import * as widgetModule from '@namespace/widget';
import { useRedirectToLogin } from './useRedirectToLogin';

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/widget', () => ({
  ...jest.requireActual('@namespace/widget'),
  getIsWidget: jest.fn(),
  usePostMessage: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  REDIRECT_PARAM: 'redirect='
}));

describe('useRedirectToLogin', () => {
  const mockPush = jest.fn();
  const mockPostMessage = jest.fn();

  beforeEach(() => {
    (useHistory as jest.Mock).mockReturnValue({ push: mockPush });
    (useLocation as jest.Mock).mockReturnValue({ pathname: '/current-path' });
    (useGeneralRoutes as jest.Mock).mockReturnValue({ login: '/login' });
    (widgetModule.usePostMessage as jest.Mock).mockReturnValue({
      postMessage: mockPostMessage
    });
  });

  it('should return true if the user is logged in', () => {
    useUserStore.setState({ role: USER_ROLES.USER });

    const { result } = renderHook(() => useRedirectToLogin(false));
    const redirect = result.current;

    expect(redirect()).toBe(true);
    expect(mockPush).not.toHaveBeenCalled();
    expect(mockPostMessage).not.toHaveBeenCalled();
  });

  it('should return false and redirect to login if the user is not a USER and IS_WIDGET is false', () => {
    useUserStore.setState({ role: USER_ROLES.GUEST });

    const { result } = renderHook(() => useRedirectToLogin(false));
    const redirect = result.current;

    expect(redirect()).toBe(false);
    expect(mockPush).toHaveBeenCalledWith(
      `/login?${REDIRECT_PARAM}/current-path`
    );
    expect(mockPostMessage).not.toHaveBeenCalled();
  });

  it('should return false and send a POST_MESSAGE if the user is not a USER and IS_WIDGET is true', () => {
    useUserStore.setState({ role: USER_ROLES.GUEST });
    jest.spyOn(widgetModule, 'getIsWidget').mockReturnValue('true');

    const { result } = renderHook(() => useRedirectToLogin(false));
    const redirect = result.current;

    expect(redirect()).toBe(false);
    expect(mockPostMessage).toHaveBeenCalledWith(
      widgetModule.POST_MESSAGE_TYPES.LOGIN,
      ''
    );
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('should return true if isShowStreamForGuest is true, even if the user is not logged in', () => {
    useUserStore.setState({ role: USER_ROLES.GUEST });

    const { result } = renderHook(() => useRedirectToLogin(true));
    const redirect = result.current;

    expect(redirect()).toBe(true);
    expect(mockPush).not.toHaveBeenCalled();
    expect(mockPostMessage).not.toHaveBeenCalled();
  });
});
