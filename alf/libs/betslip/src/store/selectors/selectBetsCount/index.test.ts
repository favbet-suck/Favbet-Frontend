import { selectBetsCount } from './index';

describe('selectBetsCount', () => {
  it('should return 0 when bets array is empty', () => {
    expect(selectBetsCount({ bets: [] })).toEqual(0);
  });

  it('should return the number of bets', () => {
    expect(selectBetsCount({ bets: [{ id: 1 }, { id: 2 }] })).toEqual(2);
  });
});
