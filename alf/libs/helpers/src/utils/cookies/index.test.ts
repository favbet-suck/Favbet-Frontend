import { getCookie, removeCookie, setCookie } from './index';

describe('results/utils', () => {
  const name = 'test';
  it('return written value', () => {
    setCookie(name, 'testValue');
    expect(getCookie(name)).toBe('testValue');
  });

  it('check typeof of return value', () => {
    setCookie(name, 'testValue');
    expect(typeof getCookie(name)).toBe('string');
  });

  it('getCookie() return default value if key is not found', () => {
    expect(getCookie('setsKey', 'default value')).toBe('default value');
  });

  it('removeCookie() deleting the value that was set by the key', () => {
    setCookie(name, 'testValue');
    removeCookie(name);
    expect(getCookie(name)).toBe(undefined);
  });
});
