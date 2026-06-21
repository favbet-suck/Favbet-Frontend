import { DateTime } from 'luxon';
import getDateTime from '../getDateTime';
import getHours from './index';

jest.mock('../getDateTime');

describe('getHours', () => {
  it('returns the difference in full hours between now and given date', () => {
    const now = DateTime.local();
    const threeHoursAgo = now.minus({ hours: 3 });

    (getDateTime as jest.Mock).mockReturnValue(threeHoursAgo);

    const timestamp = Math.floor(threeHoursAgo.toSeconds());
    const result = getHours(timestamp);

    expect(result).toBe(3);
  });
});
