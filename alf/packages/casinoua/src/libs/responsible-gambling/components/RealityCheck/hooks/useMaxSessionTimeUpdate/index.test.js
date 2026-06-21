import useMaxSessionTimeUpdate from './index';

describe('libs/responsible-gambling/RealityCheck/useMaxSessionTimeUpdate', () => {
  it('should call "onUpdate" once on mount', () => {
    const onUpdate = jest.fn();
    const value = 60;

    global.renderHookWithProps({
      providers: [],
      getHook: () => useMaxSessionTimeUpdate({ value, onUpdate })
    });

    const args = [1, { maxSessionTime: 1 }];

    expect(onUpdate).toHaveBeenNthCalledWith(...args);
  });

  it('should call "onUpdate" twice: on mount & update', async () => {
    const onUpdate = jest.fn();
    let value = 60;

    const { rerender } = global.renderHookWithProps({
      providers: [],
      getHook: () => useMaxSessionTimeUpdate({ value, onUpdate })
    });

    value = 600;

    rerender();

    const args = [2, { maxSessionTime: 10 }];

    expect(onUpdate).toHaveBeenNthCalledWith(...args);
  });

  it('should not call "onUpdate" for non-numeric "value"', () => {
    const onUpdate = jest.fn();
    const value = '60';

    global.renderHookWithProps({
      providers: [],
      getHook: () => useMaxSessionTimeUpdate({ value, onUpdate })
    });

    expect(onUpdate).not.toHaveBeenCalled();
  });
});
