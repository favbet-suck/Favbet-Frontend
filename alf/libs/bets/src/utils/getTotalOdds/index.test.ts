import { getTotalOdds } from './index';

describe('bets/getTotalOdds', () => {
  it('should return "0.1" (number)', () => {
    const result = getTotalOdds([{ outcomeCoef: 0.1 }], 1);
    const expected = 0.1;

    expect(result).toStrictEqual(expected);
  });

  it('should return "2" (number)', () => {
    const result = getTotalOdds([{ outcomeCoef: 1 }, { outcomeCoef: 10 }], 2);
    const expected = 2;

    expect(result).toStrictEqual(expected);
  });
});
