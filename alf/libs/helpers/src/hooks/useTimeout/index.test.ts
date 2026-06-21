import useTimeout from './index';

const callback = jest.fn();
const secondCallback = jest.fn();

const setIntervalImplementation = (cb: () => void) => {
  cb();
  // fake timer id
  return 1234 as unknown as NodeJS.Timeout;
};

describe('helpers/src/hooks/useTimeout', () => {
  beforeEach(() => {
    jest.useFakeTimers();

    jest
      .spyOn(window, 'setInterval')
      .mockImplementation(setIntervalImplementation);
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.clearAllMocks();
  });

  it('useTimeout, delay 0', () => {
    global.renderHookWithProps({
      providers: [],
      getHook: () => useTimeout(callback, 0)
    });

    jest.runAllTimers();

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('useTimeout, if not have delay clearTimeout and callback  not called', () => {
    jest.spyOn(window, 'clearTimeout').mockImplementation(() => {});

    const { unmount } = global.renderHookWithProps({
      providers: [],
      getHook: () => useTimeout(secondCallback, null)
    });
    unmount();

    expect(secondCallback).toHaveBeenCalledTimes(0);
    expect(window.clearTimeout).toHaveBeenCalledTimes(0);
  });

  it('useTimeout, clearTimeout to be called', () => {
    jest.spyOn(window, 'clearTimeout').mockImplementation(() => {});

    const { unmount } = global.renderHookWithProps({
      providers: [],
      getHook: () => useTimeout(callback, 0)
    });

    jest.runAllTimers();

    unmount();

    expect(window.clearTimeout).toHaveBeenCalledTimes(1);
  });
});
