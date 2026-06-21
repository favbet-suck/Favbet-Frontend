import { DateTime } from 'luxon';
import getIntervalCount from './index';

describe('getIntervalCount', () => {
  it('returns 1 when dateTime is in the future', () => {
    const future = DateTime.local().plus({ minutes: 10 });
    expect(getIntervalCount(future)).toBe(1);
  });

  it('returns 1 when difference is 0 minutes', () => {
    const now = DateTime.local();
    expect(getIntervalCount(now)).toBe(1);
  });

  it('returns 2 when 61 minutes passed with default duration 60', () => {
    const past = DateTime.local().minus({ minutes: 61 });
    expect(getIntervalCount(past)).toBe(2);
  });

  it('returns correct count with custom duration', () => {
    const past = DateTime.local().minus({ minutes: 45 });
    expect(getIntervalCount(past, 15)).toBe(4);
  });
});
