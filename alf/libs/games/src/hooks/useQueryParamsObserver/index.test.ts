import { act, renderHook } from '@testing-library/react';
import { useQueryParamsObserver } from './index';

describe('useQueryParamsObserver', () => {
  const originalLocation = window.location;

  beforeEach(() => {
    const mockLocation = {
      ...window.location,
      search: '?foo=bar',
      pathname: '/',
      hash: '',
      href: 'http://localhost/?foo=bar'
    };
    Object.defineProperty(window, 'location', {
      value: mockLocation,
      writable: true
    });
  });

  afterEach(() => {
    Object.defineProperty(window, 'location', {
      value: originalLocation,
      writable: true
    });
  });

  it('should return initial query params', () => {
    const { result } = renderHook(useQueryParamsObserver);
    expect(result.current.get('foo')).toBe('bar');
  });

  it('should update params on pushState', () => {
    const { result } = renderHook(useQueryParamsObserver);

    act(() => {
      window.location.search = '?baz=qux';
      window.history.pushState(
        {},
        '',
        window.location.pathname + window.location.search
      );
    });

    expect(result.current.get('baz')).toBe('qux');
  });

  it('should update params on replaceState', () => {
    const { result } = renderHook(useQueryParamsObserver);

    act(() => {
      window.location.search = '?hello=world';
      window.history.replaceState(
        {},
        '',
        window.location.pathname + window.location.search
      );
    });

    expect(result.current.get('hello')).toBe('world');
  });

  it('should update params on popstate', () => {
    const { result } = renderHook(useQueryParamsObserver);

    act(() => {
      window.location.search = '?pop=state';
      window.dispatchEvent(new PopStateEvent('popstate'));
    });

    expect(result.current.get('pop')).toBe('state');
  });
});
