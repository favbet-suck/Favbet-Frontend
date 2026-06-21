import { act } from '@testing-library/react';
import { usePagination } from './index';

const renderHook = () =>
  global.renderHookWithProps<ReturnType<typeof usePagination>>({
    providers: [],
    getHook: () => usePagination()
  });

describe('usePagination', () => {
  it('check default work usePagination', () => {
    const { result } = renderHook();

    expect(result.current.currentPage).toBe(1);
    expect(result.current.pagesCount).toBe(1);
  });

  it('usePagination, set pagesCount 5, setCurrentPage 10', () => {
    const { result } = renderHook();
    act(() => {
      result.current.onPageChange(5);
      result.current.setPagesCount(10);
    });

    expect(result.current.currentPage).toBe(5);
    expect(result.current.pagesCount).toBe(10);
  });

  it('reset currentPage', () => {
    const { result } = renderHook();
    act(() => {
      result.current.reset();
    });

    expect(result.current.currentPage).toBe(1);
  });
});
