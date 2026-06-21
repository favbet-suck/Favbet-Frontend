import { renderHook } from '@testing-library/react';
import { useLogOptimove } from '@namespace/analytics';
import { useLogWindowOptimove } from './index';

jest.mock('@namespace/analytics', () => ({
  useLogOptimove: jest.fn()
}));

type WindowWithOptimove = Window & {
  logOptimove?: ReturnType<typeof useLogOptimove>;
};

describe('useLogWindowOptimove', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    delete (window as WindowWithOptimove).logOptimove;
  });

  it('assigns logOptimove to window on mount', () => {
    const logFn = jest.fn();
    (useLogOptimove as jest.Mock).mockReturnValue(logFn);

    renderHook(() => useLogWindowOptimove());

    expect((window as WindowWithOptimove).logOptimove).toBe(logFn);
  });

  it('updates window.logOptimove when logOptimove reference changes', () => {
    const firstFn = jest.fn();
    const secondFn = jest.fn();

    (useLogOptimove as jest.Mock)
      .mockReturnValueOnce(firstFn)
      .mockReturnValueOnce(secondFn);

    const { rerender } = renderHook(() => useLogWindowOptimove());

    expect((window as WindowWithOptimove).logOptimove).toBe(firstFn);

    rerender();

    expect((window as WindowWithOptimove).logOptimove).toBe(secondFn);
  });
});
