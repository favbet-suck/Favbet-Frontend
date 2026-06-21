import getDurationFromMillis from './index';

describe('getDurationFromMillis', () => {
  it('formats milliseconds using the default format', () => {
    expect(getDurationFromMillis(65_000)).toBe('01:05');
  });

  it('supports a custom duration format', () => {
    expect(getDurationFromMillis(3_661_000, 'hh:mm:ss')).toBe('01:01:01');
  });

  it('uses the default millis and format when omitted', () => {
    expect(getDurationFromMillis()).toBe('00:00');
  });
});
