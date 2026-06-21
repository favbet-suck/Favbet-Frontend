import { roundTime } from './index';

describe('user/utils/roundTime', () => {
  it('should return lowest near integer', () => {
    const result = roundTime(-1.4);
    const expected = 1;

    expect(result).toBe(expected);
  });
});

describe('user/utils/roundTime', () => {
  it('should return highest near integer', () => {
    const result = roundTime(1.6);
    const expected = 2;

    expect(result).toBe(expected);
  });
});
