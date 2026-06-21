import { BROWSER_TYPES as BrowserTypes } from '../../constants';
import { detectBrowser } from './index';

describe('detectBrowser', () => {
  it('Returns Firefox for Firefox user agent', () => {
    Object.defineProperty(navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:89.0) Gecko/20100101 Firefox/89.0',
      configurable: true
    });
    expect(detectBrowser()).toBe(BrowserTypes.Firefox);
  });

  it('Returns Chrome for Chrome user agent', () => {
    Object.defineProperty(navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      configurable: true
    });
    expect(detectBrowser()).toBe(BrowserTypes.Chrome);
  });

  it('Returns Safari for Safari user agent', () => {
    Object.defineProperty(navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0.3 Safari/605.1.15',
      configurable: true
    });
    expect(detectBrowser()).toBe(BrowserTypes.Safari);
  });

  it('Returns Edge for Edge user agent', () => {
    Object.defineProperty(navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.864.48 Safari/537.36 Edg/91.0.864.48',
      configurable: true
    });
    expect(detectBrowser()).toBe(BrowserTypes.Edge);
  });

  it('Returns empty string for unknown user agent', () => {
    Object.defineProperty(navigator, 'userAgent', {
      value: 'UnknownBrowser/1.0',
      configurable: true
    });
    expect(detectBrowser()).toBe('');
  });
});
