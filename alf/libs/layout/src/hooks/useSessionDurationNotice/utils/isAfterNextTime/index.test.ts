import { DateTime } from 'luxon';
import isAfterNextTime from './index';

describe('isAfterNextTime', () => {
  it('returns true if nextTime is in the past', () => {
    const past = DateTime.local().minus({ minutes: 5 });
    expect(isAfterNextTime(past)).toBe(true);
  });

  it('returns false if nextTime is in the future', () => {
    const future = DateTime.local().plus({ minutes: 5 });
    expect(isAfterNextTime(future)).toBe(false);
  });

  it('returns false if nextTime is exactly now', () => {
    const now = DateTime.local();
    expect(isAfterNextTime(now)).toBe(false);
  });
});
