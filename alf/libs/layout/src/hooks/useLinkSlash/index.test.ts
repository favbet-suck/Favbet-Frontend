import { renderHook } from '@testing-library/react';
import { useLinkSlash } from './index';

describe('useLinkSlash', () => {
  let replaceStateSpy: jest.SpyInstance;

  beforeEach(() => {
    replaceStateSpy = jest
      .spyOn(window.history, 'replaceState')
      .mockImplementation();
  });

  afterEach(() => {
    replaceStateSpy.mockRestore();
  });

  const setLocation = (url: string) => {
    Object.defineProperty(window, 'location', {
      value: new URL(url),
      writable: true
    });
  };

  it('does not call replaceState when isReady is false', () => {
    setLocation('http://localhost/path');
    renderHook(() => useLinkSlash(false));

    expect(replaceStateSpy).not.toHaveBeenCalled();
  });

  it('appends a slash to the pathname when isReady is true', () => {
    setLocation('http://localhost/some-path');
    renderHook(() => useLinkSlash(true));

    expect(replaceStateSpy).toHaveBeenCalledWith(
      window.history.state,
      '',
      new URL('http://localhost/some-path/')
    );
  });

  it('keeps search params and hash when appending a slash', () => {
    setLocation('http://localhost/some-path?query=123#section');
    renderHook(() => useLinkSlash(true));

    expect(replaceStateSpy).toHaveBeenCalledWith(
      window.history.state,
      '',
      new URL('http://localhost/some-path/?query=123#section')
    );
  });

  it('still calls replaceState even if the pathname already ends with a slash', () => {
    setLocation('http://localhost/some-path/');
    renderHook(() => useLinkSlash(true));

    expect(replaceStateSpy).toHaveBeenCalledWith(
      window.history.state,
      '',
      new URL('http://localhost/some-path/')
    );
  });

  it('preserves query parameters and hash when pathname already has a slash', () => {
    setLocation('http://localhost/some-path/?query=123#section');
    renderHook(() => useLinkSlash(true));

    expect(replaceStateSpy).toHaveBeenCalledWith(
      window.history.state,
      '',
      new URL('http://localhost/some-path/?query=123#section')
    );
  });
});
