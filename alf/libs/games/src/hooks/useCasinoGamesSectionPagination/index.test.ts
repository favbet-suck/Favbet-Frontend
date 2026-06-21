import { act, renderHook } from '@testing-library/react';
import { useCasinoGamesSectionPagination } from '.';

const mockUseSearchParams = jest.fn();
const mockUseHistory = jest.fn();
const mockUseLocation = jest.fn();

jest.mock('@namespace/router', () => ({
  useSearchParams: () => mockUseSearchParams(),
  useHistory: () => mockUseHistory()
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: () => mockUseLocation()
}));

describe('useCasinoGamesSectionPagination', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('should return page = 1 when no "page" param is present', () => {
    mockUseSearchParams.mockReturnValue({ page: undefined });
    mockUseLocation.mockReturnValue({ pathname: '/test' });
    mockUseHistory.mockReturnValue({ replace: jest.fn() });

    const { result } = renderHook(() => useCasinoGamesSectionPagination(true));

    expect(result.current.page).toBe(1);
    expect(typeof result.current.handlePageChange).toBe('function');
  });

  it('should parse "page" param from the search params if present', () => {
    mockUseSearchParams.mockReturnValue({ page: '5' });
    mockUseLocation.mockReturnValue({ pathname: '/test' });
    mockUseHistory.mockReturnValue({ replace: jest.fn() });

    const { result } = renderHook(() => useCasinoGamesSectionPagination(true));

    expect(result.current.page).toBe(5);
    expect(typeof result.current.handlePageChange).toBe('function');
  });

  it('should call "replace" with the correct path when handlePageChange is invoked', () => {
    const replaceMock = jest.fn();
    mockUseSearchParams.mockReturnValue({ page: '3' });
    mockUseLocation.mockReturnValue({ pathname: '/casino' });
    mockUseHistory.mockReturnValue({ replace: replaceMock });

    const { result } = renderHook(() => useCasinoGamesSectionPagination(true));

    act(() => {
      if (result.current.handlePageChange) {
        result.current.handlePageChange(10);
      }
    });

    expect(replaceMock).toHaveBeenCalledWith('/casino?page=10');
  });
});
