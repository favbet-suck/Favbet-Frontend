import { DateTime } from 'luxon';
import getNextTime from './index';

describe('getNextTime', () => {
  it('returns the correct next time with default duration 60 minutes', () => {
    const now = DateTime.local().minus({ minutes: 90 });
    const timestamp = Math.floor(now.toSeconds());

    const result = getNextTime(timestamp);
    const expected = now.plus({ minutes: 120 });

    expect(result.toISO()).toBe(expected.toISO());
  });

  it('returns the correct next time with custom duration', () => {
    const now = DateTime.local().minus({ minutes: 45 });
    const timestamp = Math.floor(now.toSeconds());

    const result = getNextTime(timestamp, 15);
    const expected = now.plus({ minutes: 60 });

    expect(result.toISO()).toBe(expected.toISO());
  });
});
