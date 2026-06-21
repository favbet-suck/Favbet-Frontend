import { DateTime } from 'luxon';
import { useI18nStore } from '../../store';
import { getZeroTimeDateNow } from '.';

describe('getZeroTimeDateNow', () => {
  const TEST_DATE = '2025-06-24T01:30:45.123Z';

  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(TEST_DATE));
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    useI18nStore.setState({ timezone: 'Europe/Kyiv' });
  });

  it('should return DateTime object', () => {
    const result = getZeroTimeDateNow();

    expect(result).toBeInstanceOf(DateTime);
  });

  it('should return current date according to current timezone', () => {
    useI18nStore.setState({ timezone: 'America/Los_Angeles' });
    const result = getZeroTimeDateNow();

    expect(result.toISODate()).toBe('2025-06-23');
  });

  it('should return DateTime object with current timezone set', () => {
    useI18nStore.setState({ timezone: 'America/Los_Angeles' });
    const result = getZeroTimeDateNow();

    expect(result.zoneName).toBe('America/Los_Angeles');
  });

  it('should return date with zeroed time', () => {
    const result = getZeroTimeDateNow();

    expect(result.toISOTime()).toBe('00:00:00.000+03:00');
  });

  it('should return invalid DateTime if timezone is invalid', () => {
    useI18nStore.setState({ timezone: 'non-existent-timezone' });
    const result = getZeroTimeDateNow();

    expect(result.isValid).toBe(false);
  });
});
