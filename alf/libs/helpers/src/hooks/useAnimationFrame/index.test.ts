import useAnimationFrame from './index';

const requestAnimationFrameMock = jest
  .fn()
  .mockImplementationOnce((callback) => callback(1000))
  .mockImplementationOnce((callback) => callback(2000));

const requestAnimationFrameSecondMock = jest.fn();

const spyForCancelAnimationFrame = jest
  .spyOn(window, 'cancelAnimationFrame')
  .mockImplementation((callback) => callback);

const callback = jest.fn();

describe('helpers/src/hooks/useAnimationFrame', () => {
  it('useAnimationFrame, delay 1000 callback called', () => {
    window.requestAnimationFrame = requestAnimationFrameMock;
    global.renderHookWithProps({
      providers: [],
      getHook: () => useAnimationFrame(callback, 1000)
    });
    jest.advanceTimersByTime(1000);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('useAnimationFrame, delay 0', () => {
    window.requestAnimationFrame = requestAnimationFrameSecondMock;
    global.renderHookWithProps({
      providers: [],
      getHook: () => useAnimationFrame(callback, 0)
    });
    expect(requestAnimationFrameSecondMock).toHaveBeenCalledTimes(1);
  });

  it('useAnimationFrame unmount', () => {
    const mockedUseAnimationFrame = global.renderHookWithProps({
      providers: [],
      getHook: () => useAnimationFrame(callback, 0)
    });

    mockedUseAnimationFrame.unmount();
    expect(spyForCancelAnimationFrame).toHaveBeenCalledTimes(1);
  });
});
