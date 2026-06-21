import { renderHook } from '@testing-library/react';
import { useShallowMemo } from './index';

describe('useShallowMemo', () => {
  it('returns initial value on first render', () => {
    const value = { a: 1 };

    const { result } = renderHook(() => useShallowMemo(value));

    expect(result.current).toBe(value);
  });

  it('returns same reference if value is shallow-equal', () => {
    const initial = { a: 1 };

    const { result, rerender } = renderHook(
      ({ value }) => useShallowMemo(value),
      {
        initialProps: { value: initial }
      }
    );

    const firstResult = result.current;

    rerender({ value: { a: 1 } });

    expect(result.current).toBe(firstResult);
  });

  it('returns new reference if value changes', () => {
    const initial = { a: 1 };

    const { result, rerender } = renderHook(
      ({ value }) => useShallowMemo(value),
      {
        initialProps: { value: initial }
      }
    );

    const firstResult = result.current;

    rerender({ value: { a: 2 } });

    expect(result.current).not.toBe(firstResult);
    expect(result.current).toEqual({ a: 2 });
  });

  it('works with primitive values', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useShallowMemo(value),
      {
        initialProps: { value: 1 }
      }
    );

    const first = result.current;

    rerender({ value: 1 });

    expect(result.current).toBe(first);

    rerender({ value: 2 });

    expect(result.current).toBe(2);
  });
});
