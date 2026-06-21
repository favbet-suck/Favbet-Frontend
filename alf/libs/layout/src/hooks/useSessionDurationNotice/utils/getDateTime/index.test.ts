import { DateTime } from 'luxon';
import getDateTime from './index';

describe('getDateTime', () => {
  it('returns correct DateTime object from timestamp in seconds', () => {
    const timestampInSeconds = 1720435200;
    const result = getDateTime(timestampInSeconds);

    expect(result).toBeInstanceOf(DateTime);
    expect(result.toSeconds()).toBe(timestampInSeconds);
  });
});
