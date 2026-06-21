import { act, renderHook } from '@testing-library/react';
import { useOutcomeCoefChange } from './index';

jest.useFakeTimers();

describe('useOutcomeCoefChange', () => {
  it('should return null initially', () => {
    const { result } = renderHook(() => useOutcomeCoefChange(1));
    expect(result.current).toBeNull();
  });

  it('should return "up" when coef increases', () => {
    const { result, rerender } = renderHook(
      ({ coef }) => useOutcomeCoefChange(coef),
      {
        initialProps: { coef: 1 }
      }
    );

    rerender({ coef: 2 });

    expect(result.current).toBe('up');
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(result.current).toBeNull();
  });

  it('should return "down" when coef decreases', () => {
    const { result, rerender } = renderHook(
      ({ coef }) => useOutcomeCoefChange(coef),
      {
        initialProps: { coef: 2 }
      }
    );

    rerender({ coef: 1 });

    expect(result.current).toBe('down');
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(result.current).toBeNull();
  });

  it('should reset timeout when coef changes again before timeout expires', () => {
    const { result, rerender } = renderHook(
      ({ coef }) => useOutcomeCoefChange(coef),
      {
        initialProps: { coef: 1 }
      }
    );

    rerender({ coef: 2 });
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    rerender({ coef: 3 });

    expect(result.current).toBe('up');
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(result.current).toBeNull();
  });

  it('should use custom timeout value', () => {
    const { result, rerender } = renderHook(
      ({ coef, timeout }) => useOutcomeCoefChange(coef, timeout),
      {
        initialProps: { coef: 1, timeout: 5000 }
      }
    );

    rerender({ coef: 2, timeout: 5000 });

    expect(result.current).toBe('up');
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(result.current).toBeNull();
  });
});
