import { DateTime } from 'luxon';
import type { FilterData } from '../store/types';
import { stringifyFilterToSearchParams } from './stringifyFilterToSearchParams';

describe('stringifyFilterToSearchParams', () => {
  it('serializes plain key-value string pairs', () => {
    const input: FilterData = {
      team: 'Lions',
      league: 'Premier'
    };

    const result = stringifyFilterToSearchParams(input);

    expect(result).toBe('team=Lions&league=Premier');
  });

  it('serializes DateTime values to ISO strings in UTC', () => {
    const start = DateTime.fromISO('2024-06-01T15:30:00+03:00'); // UTC+3
    const end = DateTime.fromISO('2024-06-03T10:00:00+03:00');

    const input = {
      startDate: start,
      endDate: end
    } as FilterData;

    const result = stringifyFilterToSearchParams(input);

    expect(result).toBe(
      'startDate=2024-06-01T12%3A30%3A00.000Z&endDate=2024-06-03T07%3A00%3A00.000Z'
    );
  });

  it('includes both DateTime and string values', () => {
    const date = DateTime.fromISO('2024-01-01T12:00:00');
    const input = {
      startDate: date,
      status: 'active'
    } as unknown as FilterData;

    const result = stringifyFilterToSearchParams(input);

    expect(result).toBe('startDate=2024-01-01T12%3A00%3A00.000Z&status=active');
  });

  it('skips null, undefined, and empty string values', () => {
    const input: FilterData = {
      status: '',
      type: undefined as unknown as string,
      extra: null as unknown as string
    };

    const result = stringifyFilterToSearchParams(input);

    expect(result).toBe('');
  });
});
