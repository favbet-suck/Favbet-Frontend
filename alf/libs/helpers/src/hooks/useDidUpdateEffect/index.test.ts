import { useDidUpdateEffect } from './index';

describe('libs/common/useDidUpdateEffect', () => {
  it('should call "effect" for updated dependency', () => {
    let randomDependency = false;

    const mockEffect = jest.fn();
    const { rerender } = global.renderHookWithProps({
      providers: [],
      getHook: () => useDidUpdateEffect(mockEffect, [randomDependency])
    });

    randomDependency = true;

    rerender();

    expect(mockEffect).toHaveBeenCalledTimes(1);
  });

  it('should not call "effect" for initializing', () => {
    const mockEffect = jest.fn();
    const randomDependency = true;

    global.renderHookWithProps({
      providers: [],
      getHook: () => useDidUpdateEffect(mockEffect, [randomDependency])
    });

    expect(mockEffect).toHaveBeenCalledTimes(0);
  });
});
