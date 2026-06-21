import { act, renderHook } from '@testing-library/react';
import useFullscreenDiv from './index';

describe('useFullscreenDiv', () => {
  let requestFullscreenMock: jest.Mock;
  let exitFullscreenMock: jest.Mock;

  beforeEach(() => {
    requestFullscreenMock = jest.fn();
    exitFullscreenMock = jest.fn();

    Object.defineProperty(HTMLElement.prototype, 'requestFullscreen', {
      configurable: true,
      value: requestFullscreenMock
    });

    Object.defineProperty(document, 'exitFullscreen', {
      configurable: true,
      value: exitFullscreenMock
    });

    Object.defineProperty(document, 'fullscreenElement', {
      configurable: true,
      value: null,
      writable: true
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('return initial state', () => {
    const { result } = renderHook(() => useFullscreenDiv());

    expect(result.current.isFullscreen).toBe(false);
    expect(result.current.divRef.current).toBe(null);
    expect(typeof result.current.enterFullscreen).toBe('function');
    expect(typeof result.current.exitFullscreen).toBe('function');
  });

  it('should call requestFullscreen when enterFullscreen is called', () => {
    const { result } = renderHook(() => useFullscreenDiv());

    const div = document.createElement('div');

    act(() => {
      result.current.divRef.current = div;
    });

    act(() => {
      result.current.enterFullscreen();
    });

    expect(requestFullscreenMock).toHaveBeenCalledTimes(1);
  });

  it('should call document.exitFullscreen when exitFullscreen is called', () => {
    const { result } = renderHook(() => useFullscreenDiv());

    act(() => {
      result.current.exitFullscreen();
    });

    expect(exitFullscreenMock).toHaveBeenCalledTimes(1);
  });

  it('should update isFullscreen on fullscreenchange event', () => {
    const { result } = renderHook(() => useFullscreenDiv());

    act(() => {
      Object.defineProperty(document, 'fullscreenElement', {
        configurable: true,
        value: document.createElement('div')
      });

      document.dispatchEvent(new Event('fullscreenchange'));
    });

    expect(result.current.isFullscreen).toBe(true);

    act(() => {
      Object.defineProperty(document, 'fullscreenElement', {
        configurable: true,
        value: null
      });

      document.dispatchEvent(new Event('fullscreenchange'));
    });

    expect(result.current.isFullscreen).toBe(false);
  });
});
