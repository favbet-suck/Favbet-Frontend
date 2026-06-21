import { act, renderHook } from '@testing-library/react';
import { useOnSlideMove } from './index';

jest.mock('@namespace/helpers', () => ({
  IS_PRERENDER: false
}));

describe('useOnSlideMove', () => {
  it('calls callback when not moving', () => {
    const { result } = renderHook(() => useOnSlideMove());
    const callback = jest.fn();

    act(() => {
      result.current.handleClickOnMove(
        { preventDefault: jest.fn(), stopPropagation: jest.fn() } as never,
        callback
      );
    });

    expect(callback).toHaveBeenCalled();
  });

  it('prevents click when moving', () => {
    const { result } = renderHook(() => useOnSlideMove());
    const event = {
      preventDefault: jest.fn(),
      stopPropagation: jest.fn()
    };

    act(() => {
      result.current.setIsMove(true);
    });

    act(() => {
      result.current.handleClickOnMove(event as never);
    });

    expect(event.preventDefault).toHaveBeenCalled();
    expect(event.stopPropagation).toHaveBeenCalled();
  });
});
