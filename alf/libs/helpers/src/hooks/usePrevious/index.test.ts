import { renderHook } from '@testing-library/react';
import { usePrevious } from './index';

const firstValue = 'first';
const secondValue = 'second';
const thirdValue = 'third';

describe('helpers/src/hooks/usePrevious', () => {
  it('should return undefined on first call', () => {
    const { result } = renderHook(usePrevious, {
      initialProps: firstValue
    });

    expect(result.current).toBeUndefined();
  });

  it('should return first value on second call', () => {
    const { result, rerender } = renderHook(usePrevious, {
      initialProps: firstValue
    });
    rerender(secondValue);

    expect(result.current).toBe(firstValue);
  });

  it('should return second value on third call', () => {
    const { result, rerender } = renderHook(usePrevious, {
      initialProps: firstValue
    });
    rerender(secondValue);
    rerender(thirdValue);

    expect(result.current).toBe(secondValue);
  });

  it("should return first value on third call if second value didn't change", () => {
    const { result, rerender } = renderHook(usePrevious, {
      initialProps: firstValue
    });
    rerender(secondValue);
    rerender(secondValue);

    expect(result.current).toBe(firstValue);
  });
});
