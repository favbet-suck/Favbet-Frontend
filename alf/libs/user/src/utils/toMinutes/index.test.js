import { toMinutes } from './index';

describe('user/utils/toMinutes', () => {
  it('should return parsed number', () => {
    const result = toMinutes(600);
    const expected = 10;

    expect(result).toBe(expected);
  });
});
