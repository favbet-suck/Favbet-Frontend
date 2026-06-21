import { matchPath } from 'react-router';
import { renderHook } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { getSessionStorageValue } from '@namespace/helpers';
import { useSearchParams } from '@namespace/router';
import { useLoginSuccessRedirectLink } from './index';

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn(() => ({ redirectUrl: '/success-register' })),
  useMatchPath: jest.fn(() => ({}))
}));

jest.mock('react-router', () => ({
  ...jest.requireActual('react-router'),
  matchPath: jest.fn().mockReturnValue(true)
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    forgotPassword: '/forgot-password',
    confirmEmailChange: '/confirm_email_change',
    home: '/home',
    login: '/login'
  }),
  SiteSettingsContext: 'SiteSettingsContext'
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn().mockReturnValue({
    pathname: '/login'
  })
}));

jest.mock('@namespace/helpers', () => ({
  getSessionStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {
    PREV_PATHNAME: 'PREV_PATHNAME',
    REDIRECT_URL: 'REDIRECT_URL'
  }
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockReturnValue([{}])
}));

describe('useLoginSuccessRedirectLink', () => {
  it('should return sessionRedirectURL when available', () => {
    const { result } = renderHook(() => useLoginSuccessRedirectLink());

    expect(result.current).toEqual('/success-register');
  });

  it('should return prevPathname when available and conditions match', () => {
    useSearchParams.mockReturnValue({});
    getSessionStorageValue.mockReturnValue('/prev-pathname');
    useGeneralRoutes.mockReturnValue({
      forgotPassword: '/forgot-password',
      register: '/register',
      login: '/login'
    });

    const { result } = renderHook(() => useLoginSuccessRedirectLink());

    expect(result.current).toEqual('/prev-pathname');
  });

  it('should return home when no other conditions match', () => {
    useSearchParams.mockReturnValue({});
    getSessionStorageValue.mockReturnValue('');
    useGeneralRoutes.mockReturnValue({ home: '/home' });

    const { result } = renderHook(() => useLoginSuccessRedirectLink());

    expect(result.current).toEqual('/home');
  });

  it('should return home when prevPathname matches confirmEmailChange route', () => {
    useSearchParams.mockReturnValue({});
    getSessionStorageValue.mockImplementation((key) => {
      if (key === 'PREV_PATHNAME') {
        return '/confirm_email_change/custom_token';
      }
      if (key === 'REDIRECT_URL') {
        return null;
      }
      return null;
    });

    const { result } = renderHook(() => useLoginSuccessRedirectLink());

    expect(result.current).toEqual('/home');
  });

  it('should return home when prevPathname matches login route', () => {
    useSearchParams.mockReturnValue({});
    getSessionStorageValue.mockImplementation((key) => {
      if (key === 'PREV_PATHNAME') {
        return '/login';
      }
      if (key === 'REDIRECT_URL') {
        return null;
      }
      return null;
    });

    const { result } = renderHook(() => useLoginSuccessRedirectLink());

    expect(result.current).toEqual('/home');
  });

  it('should return home when prevPathname matches login route with parameters', () => {
    useSearchParams.mockReturnValue({});
    getSessionStorageValue.mockImplementation((key) => {
      if (key === 'PREV_PATHNAME') {
        return '/login?redirect=/sports';
      }
      if (key === 'REDIRECT_URL') {
        return null;
      }
      return null;
    });

    const { result } = renderHook(() => useLoginSuccessRedirectLink());

    expect(result.current).toEqual('/home');
  });

  it('should return prevPathname when it does not match login route', () => {
    useSearchParams.mockReturnValue({});
    getSessionStorageValue.mockImplementation((key) => {
      if (key === 'PREV_PATHNAME') {
        return '/sports/football';
      }
      if (key === 'REDIRECT_URL') {
        return null;
      }
      return null;
    });
    matchPath.mockImplementation((pattern, path) => {
      if (pattern.path === '/sports/football' && path === '/login') {
        return null;
      }
      return null;
    });

    const { result } = renderHook(() => useLoginSuccessRedirectLink());

    expect(result.current).toEqual('/sports/football');
  });
});
