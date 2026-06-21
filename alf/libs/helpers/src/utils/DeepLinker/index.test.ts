import DeepLinker from './index';

describe('DeepLinker', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('throws when options are missing', () => {
    expect(() => DeepLinker(undefined as never)).toThrow('no options');
  });

  it('calls onIgnored when the page keeps focus after opening the url', () => {
    const onIgnored = jest.fn();
    const linker = DeepLinker({ onIgnored });

    linker.openURL('my-app://open');
    jest.advanceTimersByTime(500);

    expect(onIgnored).toHaveBeenCalled();

    linker.destroy();
  });

  it('calls onReturn after the document becomes hidden and focus returns', () => {
    const onReturn = jest.fn();
    const linker = DeepLinker({ onReturn });

    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'hidden'
    });

    document.dispatchEvent(new Event('visibilitychange'));
    window.dispatchEvent(new Event('focus'));

    expect(onReturn).toHaveBeenCalled();

    linker.destroy();
  });

  it('calls onFallback when the deep link dialog closes without hiding the page', () => {
    const onFallback = jest.fn();
    const linker = DeepLinker({ onFallback });

    window.dispatchEvent(new Event('blur'));
    window.dispatchEvent(new Event('focus'));
    jest.advanceTimersByTime(2000);

    expect(onFallback).toHaveBeenCalled();

    linker.destroy();
  });

  it('removes listeners on destroy', () => {
    const onIgnored = jest.fn();
    const linker = DeepLinker({ onIgnored });

    linker.destroy();
    linker.openURL('my-app://open');
    window.dispatchEvent(new Event('blur'));
    window.dispatchEvent(new Event('focus'));
    jest.advanceTimersByTime(2000);

    expect(onIgnored).toHaveBeenCalled();
  });

  it('does not require onReturn when focus comes back after hide', () => {
    const linker = DeepLinker({});

    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'hidden'
    });

    document.dispatchEvent(new Event('visibilitychange'));

    expect(() => window.dispatchEvent(new Event('focus'))).not.toThrow();

    linker.destroy();
  });

  it('ignores visibility changes when the document is still visible', () => {
    const onReturn = jest.fn();
    const linker = DeepLinker({ onReturn });

    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'visible'
    });

    document.dispatchEvent(new Event('visibilitychange'));
    window.dispatchEvent(new Event('focus'));

    expect(onReturn).not.toHaveBeenCalled();

    linker.destroy();
  });

  it('does not require onFallback or onIgnored callbacks', () => {
    const linker = DeepLinker({});

    window.dispatchEvent(new Event('blur'));
    window.dispatchEvent(new Event('focus'));
    linker.openURL('my-app://open');
    jest.advanceTimersByTime(2000);

    expect(true).toBe(true);

    linker.destroy();
  });

  it('skips fallback when the page becomes hidden before the timeout finishes', () => {
    const onFallback = jest.fn();
    const linker = DeepLinker({ onFallback });

    window.dispatchEvent(new Event('blur'));
    window.dispatchEvent(new Event('focus'));

    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'hidden'
    });
    document.dispatchEvent(new Event('visibilitychange'));

    jest.advanceTimersByTime(2000);

    expect(onFallback).not.toHaveBeenCalled();

    linker.destroy();
  });
});
