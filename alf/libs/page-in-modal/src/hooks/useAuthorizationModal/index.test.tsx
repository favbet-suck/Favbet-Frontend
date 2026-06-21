import { useSearchParams as useSearchParamsDom } from 'react-router';
import { renderHook } from '@testing-library/react';
import {
  ModalContext,
  SiteSettingsContext,
  useSettingsStore
} from '@namespace/cms';
import { MODAL_QUERY_PARAMETER_NAME } from '@namespace/helpers';
import { useHistory, useSearchParams, useURLParams } from '@namespace/router';
import { USER_GROUP_TYPES } from '@namespace/user';
import { useAuthorizationModal } from '.';

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(),
  useSearchParams: jest.fn(),
  useURLParams: jest.fn()
}));

jest.mock('react-router', () => ({
  useSearchParams: jest.fn()
}));

const useHistoryMock = useHistory as unknown as jest.Mock;
const useSearchParamsMock = useSearchParams as unknown as jest.Mock;
const useURLParamsMock = useURLParams as unknown as jest.Mock;
const useSearchParamsDomMock = useSearchParamsDom as unknown as jest.Mock;

const mockHomeRoute = '/home';

const mockSiteSettings = {
  generalRoutes: {
    home: mockHomeRoute
  }
};
const mockSiteSettingsContext = [mockSiteSettings];
const mockModalContext = {};

const mockReplace = jest.fn();
const mockGoBack = jest.fn();
const mockGetSearchParams = jest.fn();
const mockSetSearchParams = jest.fn();
const mockDeleteSearchParams = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();

  useURLParamsMock.mockReturnValue({});

  useSearchParamsMock.mockReturnValue({});

  useSearchParamsDomMock.mockReturnValue([
    {
      get: mockGetSearchParams,
      delete: mockDeleteSearchParams
    },
    mockSetSearchParams
  ]);

  useHistoryMock.mockReturnValue({
    replace: mockReplace,
    goBack: mockGoBack
  });

  useSettingsStore.setState(mockSiteSettings);
});

afterEach(() => {
  jest.useRealTimers();
  jest.clearAllMocks();
});

describe('useAuthorizationModal', () => {
  it('should return a useCallback function', () => {
    const {
      result: {
        current: { close: closeHandler }
      }
    } = renderHook(() => useAuthorizationModal(), {
      wrapper: ({ children }) => (
        <ModalContext.Provider value={mockModalContext}>
          <SiteSettingsContext.Provider value={[mockSiteSettings]}>
            {children}
          </SiteSettingsContext.Provider>
        </ModalContext.Provider>
      )
    });

    expect(closeHandler).toBeInstanceOf(Function);
  });

  it('should redirect to "home" page by default', () => {
    const {
      result: {
        current: { close: closeHandler }
      }
    } = renderHook(() => useAuthorizationModal(), {
      wrapper: ({ children }) => (
        <ModalContext.Provider value={mockModalContext}>
          <SiteSettingsContext.Provider value={mockSiteSettingsContext}>
            {children}
          </SiteSettingsContext.Provider>
        </ModalContext.Provider>
      )
    });

    closeHandler();

    expect(mockReplace).toHaveBeenCalledWith(mockHomeRoute);
  });

  describe('should just remove "searchParams"', () => {
    it('if it is a success login close', () => {
      const {
        result: {
          current: { close: closeHandler }
        }
      } = renderHook(() => useAuthorizationModal(), {
        wrapper: ({ children }) => (
          <ModalContext.Provider value={mockModalContext}>
            <SiteSettingsContext.Provider value={mockSiteSettingsContext}>
              {children}
            </SiteSettingsContext.Provider>
          </ModalContext.Provider>
        )
      });

      closeHandler(true);

      expect(mockDeleteSearchParams).toHaveBeenCalledTimes(6);
      expect(mockDeleteSearchParams).toHaveBeenCalledWith(
        MODAL_QUERY_PARAMETER_NAME
      );
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('redirectUrl');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('from');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('tab');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('playMode');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('promo-code');
      expect(mockSetSearchParams).toHaveBeenCalledWith(
        {
          get: mockGetSearchParams,
          delete: mockDeleteSearchParams
        },
        {
          replace: true
        }
      );
    });

    it('if "userSegments" is present and it is an empty array', () => {
      const {
        result: {
          current: { close: closeHandler }
        }
      } = renderHook(() => useAuthorizationModal(), {
        wrapper: ({ children }) => (
          <ModalContext.Provider
            value={{
              rootPageContext: {
                page: {
                  pageConfig: {
                    userSegments: []
                  }
                }
              }
            }}
          >
            <SiteSettingsContext.Provider value={mockSiteSettingsContext}>
              {children}
            </SiteSettingsContext.Provider>
          </ModalContext.Provider>
        )
      });

      closeHandler();

      expect(mockDeleteSearchParams).toHaveBeenCalledTimes(6);
      expect(mockDeleteSearchParams).toHaveBeenCalledWith(
        MODAL_QUERY_PARAMETER_NAME
      );
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('redirectUrl');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('from');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('tab');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('playMode');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('promo-code');
      expect(mockSetSearchParams).toHaveBeenCalledWith(
        {
          get: mockGetSearchParams,
          delete: mockDeleteSearchParams
        },
        {
          replace: true
        }
      );
    });

    it('if "userSegments" is present and page for GUEST user types', () => {
      const {
        result: {
          current: { close: closeHandler }
        }
      } = renderHook(() => useAuthorizationModal(), {
        wrapper: ({ children }) => (
          <ModalContext.Provider
            value={{
              rootPageContext: {
                page: {
                  pageConfig: {
                    userSegments: [USER_GROUP_TYPES.GUEST]
                  }
                }
              }
            }}
          >
            <SiteSettingsContext.Provider value={mockSiteSettingsContext}>
              {children}
            </SiteSettingsContext.Provider>
          </ModalContext.Provider>
        )
      });

      closeHandler();

      expect(mockDeleteSearchParams).toHaveBeenCalledTimes(6);
      expect(mockDeleteSearchParams).toHaveBeenCalledWith(
        MODAL_QUERY_PARAMETER_NAME
      );
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('redirectUrl');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('from');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('tab');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('playMode');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('promo-code');
      expect(mockSetSearchParams).toHaveBeenCalledWith(
        {
          get: mockGetSearchParams,
          delete: mockDeleteSearchParams
        },
        {
          replace: true
        }
      );
    });

    it('if "userSegments" is present and page for ALL user types', () => {
      const {
        result: {
          current: { close: closeHandler }
        }
      } = renderHook(() => useAuthorizationModal(), {
        wrapper: ({ children }) => (
          <ModalContext.Provider
            value={{
              rootPageContext: {
                page: {
                  pageConfig: {
                    userSegments: [USER_GROUP_TYPES.ALL]
                  }
                }
              }
            }}
          >
            <SiteSettingsContext.Provider value={mockSiteSettingsContext}>
              {children}
            </SiteSettingsContext.Provider>
          </ModalContext.Provider>
        )
      });

      closeHandler();

      expect(mockDeleteSearchParams).toHaveBeenCalledTimes(6);
      expect(mockDeleteSearchParams).toHaveBeenCalledWith(
        MODAL_QUERY_PARAMETER_NAME
      );
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('redirectUrl');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('from');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('tab');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('playMode');
      expect(mockDeleteSearchParams).toHaveBeenCalledWith('promo-code');
      expect(mockSetSearchParams).toHaveBeenCalledWith(
        {
          get: mockGetSearchParams,
          delete: mockDeleteSearchParams
        },
        {
          replace: true
        }
      );
    });
  });

  it('should redirect to "redirectUrl" if after success login close and "redirectUrl" present in search params', () => {
    mockGetSearchParams.mockReturnValue('/redirect-to-url');

    useURLParamsMock.mockReturnValue({ redirectUrl: '/redirect-to-url' });

    const {
      result: {
        current: { close: closeHandler }
      }
    } = renderHook(() => useAuthorizationModal(), {
      wrapper: ({ children }) => (
        <ModalContext.Provider value={mockModalContext}>
          <SiteSettingsContext.Provider value={mockSiteSettingsContext}>
            {children}
          </SiteSettingsContext.Provider>
        </ModalContext.Provider>
      )
    });

    closeHandler(true);

    expect(mockReplace).toHaveBeenCalledWith('/redirect-to-url');
  });
});
