import { act, renderHook } from '@testing-library/react';
import useDetectKeyboardOpen from './index';

describe('useDetectKeyboardOpen', () => {
  const originalVisualViewport = window.visualViewport;
  const originalScreen = window.screen;

  const mockVisualViewport = {
    height: 500,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn()
  };

  beforeEach(() => {
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      value: mockVisualViewport
    });
    Object.defineProperty(window, 'screen', {
      configurable: true,
      value: { height: 500 }
    });

    mockVisualViewport.height = 500;
    mockVisualViewport.addEventListener.mockClear();
    mockVisualViewport.removeEventListener.mockClear();
  });

  afterAll(() => {
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      value: originalVisualViewport
    });
    Object.defineProperty(window, 'screen', {
      configurable: true,
      value: originalScreen
    });
  });

  const focusElement = (el: HTMLElement) =>
    act(() => el.dispatchEvent(new FocusEvent('focusin', { bubbles: true })));
  const blurElement = (el: HTMLElement) =>
    act(() => el.dispatchEvent(new FocusEvent('focusout', { bubbles: true })));

  it('returns true when keyboard is open (viewport height < threshold) and input is focused', () => {
    let resizeHandler: () => void = () => {};

    mockVisualViewport.addEventListener.mockImplementation(
      (_: string, cb: () => void) => {
        resizeHandler = cb;
      }
    );

    const { result } = renderHook(() => useDetectKeyboardOpen());

    const input = document.createElement('input');
    document.body.appendChild(input);

    focusElement(input);

    act(() => {
      mockVisualViewport.height = 100;
      resizeHandler();
    });

    expect(result.current).toBe(true);

    input.remove();
  });

  it('returns false when keyboard is closed (viewport height > threshold) even if input focused', () => {
    let resizeHandler: () => void = () => {};

    mockVisualViewport.addEventListener.mockImplementation(
      (_: string, cb: () => void) => {
        resizeHandler = cb;
      }
    );

    const { result } = renderHook(() => useDetectKeyboardOpen(undefined, true));

    const input = document.createElement('input');
    document.body.appendChild(input);

    focusElement(input);

    act(() => {
      mockVisualViewport.height = 500;
      resizeHandler();
    });

    expect(result.current).toBe(false);

    input.remove();
  });

  it('returns false by default', () => {
    const { result } = renderHook(() => useDetectKeyboardOpen());
    expect(result.current).toBe(false);
  });

  it('becomes false after blur even if viewport is small', () => {
    let resizeHandler: () => void = () => {};

    mockVisualViewport.addEventListener.mockImplementation(
      (_: string, cb: () => void) => {
        resizeHandler = cb;
      }
    );

    const { result } = renderHook(() => useDetectKeyboardOpen(undefined, true));

    const input = document.createElement('input');
    document.body.appendChild(input);

    focusElement(input);
    act(() => {
      mockVisualViewport.height = 100;
      resizeHandler();
    });
    expect(result.current).toBe(true);

    blurElement(input);
    act(() => {
      resizeHandler();
    });
    expect(result.current).toBe(false);

    input.remove();
  });
});
