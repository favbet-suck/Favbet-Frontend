import { getRoundDetails } from './index';

describe('bets/getRoundDetails', () => {
  it('should return array of groups', () => {
    const result = getRoundDetails({
      groups: [1, 'random']
    });
    const expected = [1, 'random'];

    expect(result).toStrictEqual(expected);
  });

  it('should return undfined for no passed params', () => {
    const result = getRoundDetails();
    expect(result).toBeUndefined();
  });
});
