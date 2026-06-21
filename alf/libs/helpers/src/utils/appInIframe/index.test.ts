import appInIframe from './index';

describe('appInIframe', () => {
  const originalParent = window.parent;

  afterEach(() => {
    Object.defineProperty(window, 'parent', {
      configurable: true,
      value: originalParent
    });
  });

  it('returns false when the app is not embedded', () => {
    Object.defineProperty(window, 'parent', {
      configurable: true,
      value: { location: window.location }
    });

    expect(appInIframe()).toBe(false);
  });

  it('returns true when parent and current locations differ', () => {
    Object.defineProperty(window, 'parent', {
      configurable: true,
      value: { location: { href: 'https://test.com' } }
    });

    expect(appInIframe()).toBe(true);
  });
});
