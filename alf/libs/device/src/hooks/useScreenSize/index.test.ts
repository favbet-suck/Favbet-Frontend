import { useScreenSize } from './index';

describe('@device/hooks/useScreenSize', () => {
  const renderUseScreenSizeForType = () =>
    global.renderHookWithProps({
      getHook: () => useScreenSize()
    });

  const renderUseScreenSizeForWidth = () =>
    global.renderHookWithProps({
      getHook: () => useScreenSize(true)
    });

  it('should return screen type', () => {
    const { result } = renderUseScreenSizeForType();

    expect(result.current).toEqual('desktop');
  });

  it('should return screen width', () => {
    const { result } = renderUseScreenSizeForWidth();

    expect(result.current).toEqual(1024);
  });

  it('should return screen type for windows based on width with scroll', () => {
    const { result } = renderUseScreenSizeForType();

    expect(result.current).toEqual('desktop');
  });

  it('should return screen width with scroll for windows', () => {
    Object.defineProperty(window, 'outerHeight', { value: -1 });
    Object.defineProperty(window, 'navigator', {
      value: { userAgent: 'Windows' }
    });

    const { result } = renderUseScreenSizeForWidth();

    expect(result.current).toEqual(1024);
  });
});
