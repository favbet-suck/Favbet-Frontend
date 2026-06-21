import useInterval from './index';

beforeEach(() => {
  jest
    .spyOn(window, 'setInterval')
    .mockImplementation((callback: () => void) => {
      callback();
      // fake timer id
      return 1234 as unknown as NodeJS.Timeout;
    });
});

const spyForClearInterval = jest
  .spyOn(window, 'clearInterval')
  .mockImplementation();

const callback = jest.fn();
const secondCallback = jest.fn();

describe('helpers/src/hooks/useInterval', () => {
  it('useInterval, delay 0', () => {
    global.renderHookWithProps({
      providers: [],
      getHook: () => useInterval(callback, 0)
    });
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('useInterval, if not have delay clearInterval and callback  not called', () => {
    const { unmount } = global.renderHookWithProps({
      providers: [],
      getHook: () => useInterval(secondCallback, null)
    });
    unmount();
    expect(secondCallback).toHaveBeenCalledTimes(0);
    expect(spyForClearInterval).toHaveBeenCalledTimes(0);
  });

  it('useInterval, clearInterval to be called', () => {
    const { unmount } = global.renderHookWithProps({
      providers: [],
      getHook: () => useInterval(callback, 0)
    });
    unmount();
    expect(spyForClearInterval).toHaveBeenCalledTimes(1);
  });
});
