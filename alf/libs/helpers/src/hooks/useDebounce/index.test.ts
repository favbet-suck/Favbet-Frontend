import { act, renderHook } from '@testing-library/react';
import useDebounce from './index';

jest.useFakeTimers();

describe('useDebounce', () => {
  it('should return the debounced value', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 1000 }
      }
    );

    expect(result.current).toBe('initial');

    act(() => {
      jest.advanceTimersByTime(500);
      rerender({ value: 'changed', delay: 1000 });
    });

    expect(result.current).toBe('initial');

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(result.current).toBe('changed');
  });
});
