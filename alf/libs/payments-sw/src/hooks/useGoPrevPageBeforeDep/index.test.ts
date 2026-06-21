import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { getSessionStorageValue } from '@namespace/helpers';
import { useGoPrevPageBeforeDep } from './index';

let mockDepositRoute: string;
let mockHomeRoute: string;
let mockLoginRoute: string;
let mockRegisterSuccessRoute: string;
let mockSomePrevPage: string;
let mockPush: jest.Mock;

jest.mock('@namespace/cms', () => {
  mockLoginRoute = '/login';
  mockDepositRoute = '/deposit';
  mockHomeRoute = '/home';
  mockRegisterSuccessRoute = '/register-success';

  return {
    useGeneralRoutes: jest.fn().mockReturnValue({
      login: mockLoginRoute,
      deposit: mockDepositRoute,
      home: mockHomeRoute,
      registerSuccess: mockRegisterSuccessRoute
    }),
    useOtherSettings: jest.fn().mockReturnValue({
      isEnableDepositSourceURL: false
    })
  };
});

jest.mock('@namespace/router', () => {
  mockPush = jest.fn();
  return {
    useHistory: jest.fn().mockReturnValue({
      push: mockPush
    })
  };
});

jest.mock('@namespace/helpers', () => {
  mockSomePrevPage = '/some-prev-page';

  return {
    getSessionStorageValue: jest.fn().mockReturnValue(mockSomePrevPage),
    SESSION_STORAGE_KEYS: {
      PREV_PAGE_BEFORE_DEPOSIT: 'PREV_PAGE_BEFORE_DEPOSIT'
    }
  };
});

describe('useGoPrevPageBeforeDep', () => {
  it('should navigate to home page when isEnableDepositSourceURL is false', () => {
    const { result } = renderHook(() => useGoPrevPageBeforeDep());

    act(() => {
      result.current();
    });

    expect(mockPush).toHaveBeenCalledWith(mockHomeRoute);
  });

  it('should navigate to the previous page before deposit when isEnableDepositSourceURL is true', () => {
    useOtherSettings.mockReturnValue({
      isEnableDepositSourceURL: true
    });

    const { result } = renderHook(() => useGoPrevPageBeforeDep());

    act(() => {
      result.current();
    });

    expect(mockPush).toHaveBeenCalledWith(mockSomePrevPage);
  });

  it('should navigate to home page if the previous page was login, registerSuccess, or deposit pages', () => {
    (getSessionStorageValue as jest.Mock).mockReturnValue(mockLoginRoute);

    useOtherSettings.mockReturnValue({
      isEnableDepositSourceURL: true
    });

    const { result } = renderHook(() => useGoPrevPageBeforeDep());

    act(() => {
      result.current();
    });

    expect(mockPush).toHaveBeenCalledWith(mockHomeRoute);
  });

  it('should use false as default for isEnableDepositSourceURL when useOtherSettings is missing', () => {
    useOtherSettings.mockReturnValue({});

    const { result } = renderHook(() => useGoPrevPageBeforeDep());

    act(() => {
      result.current();
    });

    expect(mockPush).toHaveBeenCalledWith(mockHomeRoute);
  });
});
