import { renderHook } from '@testing-library/react';
import useScript from './index';

describe('useScript hook', () => {
  let appendChildSpy: jest.SpyInstance;
  let removeChildSpy: jest.SpyInstance;
  let callback: jest.Mock;

  beforeEach(() => {
    appendChildSpy = jest.spyOn(document.body, 'appendChild');
    removeChildSpy = jest.spyOn(document.body, 'removeChild');
    callback = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
    document.body.innerHTML = '';
  });

  it('add new script to body', () => {
    renderHook(() =>
      useScript(
        { src: 'https://example.com/script.js', id: 'test-script' },
        callback
      )
    );

    const script = document.getElementById('test-script') as HTMLScriptElement;

    expect(script).toBeTruthy();
    expect(script.src).toContain('https://example.com/script.js');
    expect(script.async).toBe(true);
    expect(script.defer).toBe(false);
    expect(script.charset).toBe('utf-8');
    expect(appendChildSpy).toHaveBeenCalledWith(script);
    expect(callback).not.toHaveBeenCalled();
  });

  it('init callback if script exist', () => {
    const existingScript = document.createElement('script');
    existingScript.id = 'existing-script';
    document.body.appendChild(existingScript);

    renderHook(() =>
      useScript(
        { src: 'https://example.com/script.js', id: 'existing-script' },
        callback
      )
    );

    expect(callback).toHaveBeenCalled();

    const documentScripts = document.querySelectorAll('script');
    expect(documentScripts).toHaveLength(1);
  });

  it('remove script after unmount', () => {
    const { unmount } = renderHook(() =>
      useScript(
        { src: 'https://example.com/script.js', id: 'remove-script' },
        callback
      )
    );

    const script = document.getElementById(
      'remove-script'
    ) as HTMLScriptElement;
    expect(script).toBeTruthy();

    unmount();

    expect(removeChildSpy).toHaveBeenCalledWith(script);
    expect(document.getElementById('remove-script')).toBeNull();
  });

  it('if src is empty', () => {
    renderHook(() => useScript({ src: '', id: 'empty-script' }, callback));

    expect(document.getElementById('empty-script')).toBeNull();
    expect(callback).not.toHaveBeenCalled();
  });

  it('does not remove existing script on unmount', () => {
    const existingScript = document.createElement('script');
    existingScript.id = 'existing-script';
    document.body.appendChild(existingScript);

    const { unmount } = renderHook(() =>
      useScript(
        { src: 'https://example.com/script.js', id: 'existing-script' },
        callback
      )
    );

    unmount();
    expect(document.getElementById('existing-script')).toBeTruthy();
  });

  it('removes old script and adds new one if src changed', () => {
    const { rerender } = renderHook(
      ({ src, id }) => useScript({ src, id }, callback),
      {
        initialProps: {
          src: 'https://example.com/first.js',
          id: 'dynamic-script'
        }
      }
    );

    const firstScript = document.getElementById(
      'dynamic-script'
    ) as HTMLScriptElement;

    expect(firstScript).toBeTruthy();
    expect(firstScript.src).toContain('first.js');

    rerender({ src: 'https://example.com/second.js', id: 'dynamic-script' });

    const secondScript = document.getElementById(
      'dynamic-script'
    ) as HTMLScriptElement;

    expect(secondScript).toBeTruthy();
    expect(secondScript.src).toContain('second.js');

    const allScripts = document.querySelectorAll('script');
    expect(allScripts).toHaveLength(1);
  });

  it('updates script when id changes', () => {
    const { rerender } = renderHook(
      ({ src, id }) => useScript({ src, id }, callback),
      {
        initialProps: {
          src: 'https://example.com/script.js',
          id: 'first-id'
        }
      }
    );

    expect(document.getElementById('first-id')).toBeTruthy();

    rerender({
      src: 'https://example.com/script.js',
      id: 'second-id'
    });

    expect(document.getElementById('first-id')).toBeNull();
    expect(document.getElementById('second-id')).toBeTruthy();

    expect(document.querySelectorAll('script')).toHaveLength(1);
  });

  it('updates when async attribute was changed', () => {
    const { rerender } = renderHook(
      ({ async }) =>
        useScript(
          { src: 'https://example.com/script.js', id: 'async-test', async },
          callback
        ),
      {
        initialProps: { async: true }
      }
    );

    const script = document.getElementById('async-test') as HTMLScriptElement;
    expect(script.async).toBe(true);

    rerender({ async: false });

    expect(script.async).toBe(false);
  });

  it('updates when defer attribute was changed', () => {
    const { rerender } = renderHook(
      ({ defer }) =>
        useScript(
          { src: 'https://example.com/script.js', id: 'defer-test', defer },
          callback
        ),
      {
        initialProps: { defer: false }
      }
    );

    const script = document.getElementById('defer-test') as HTMLScriptElement;
    expect(script.defer).toBe(false);

    rerender({ defer: true });

    expect(script.defer).toBe(true);
  });

  it('updates charset attribute when changed', () => {
    const { rerender } = renderHook(
      ({ charSet }) =>
        useScript(
          { src: 'https://example.com/script.js', id: 'charset-test', charSet },
          callback
        ),
      {
        initialProps: { charSet: 'utf-8' }
      }
    );

    const script = document.getElementById('charset-test') as HTMLScriptElement;
    expect(script.charset).toBe('utf-8');

    rerender({ charSet: 'windows-1251' });

    expect(script.charset).toBe('windows-1251');
  });

  it('does not call callback if existing script is not in body', () => {
    const orphanScript = document.createElement('script');
    orphanScript.id = 'orphan-script';

    renderHook(() =>
      useScript(
        { src: 'https://example.com/script.js', id: 'orphan-script' },
        callback
      )
    );

    expect(callback).not.toHaveBeenCalled();
  });

  it('call callback after it changed', () => {
    const script = document.createElement('script');
    script.id = 'script-id';
    document.body.appendChild(script);

    const secondCallback = jest.fn();

    const { rerender } = renderHook(
      ({ callback: initCallback }) =>
        useScript(
          { src: 'https://example.com/script.js', id: 'script-id' },
          initCallback
        ),
      {
        initialProps: {
          callback
        }
      }
    );

    expect(callback).toHaveBeenCalled();

    rerender({ callback: secondCallback });

    expect(secondCallback).toHaveBeenCalled();
  });
});
