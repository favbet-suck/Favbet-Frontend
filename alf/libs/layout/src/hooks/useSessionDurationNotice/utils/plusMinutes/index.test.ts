import { DateTime } from 'luxon';
import plusMinutes from './index';

describe('plusMinutes', () => {
  it('adds the given number of minutes to the DateTime', () => {
    const original = DateTime.fromISO('2025-01-01T12:00:00');
    const result = plusMinutes(original, 30);

    expect(result.toISO()).toBe('2025-01-01T12:30:00.000+00:00');
  });

  it('returns a new DateTime object and does not mutate original', () => {
    const original = DateTime.fromISO('2025-01-01T12:00:00');
    const result = plusMinutes(original, 15);

    expect(result).not.toBe(original);
    expect(result.toISO()).toBe('2025-01-01T12:15:00.000+00:00');
    expect(original.toISO()).toBe('2025-01-01T12:00:00.000+00:00');
  });
});
