import { normalizeBets } from './index';

describe('libs/bets/store/normalize/normalizeBets', () => {
  it('should return valid value', () => {
    const data = [
      {
        bets: [],
        move: 0,
        amount: '1',
        currency: 'random-currency-1'
      },
      {
        bets: [],
        move: 1,
        amount: '2',
        currency: 'random-currency-2'
      }
    ];
    const result = normalizeBets(data);
    const expected = [
      {
        bets: [],
        amount: '',
        currency: 'random-currency-1',
        move: 0,
        payout: '1 random-currency-1'
      },
      {
        bets: [],
        amount: '2 random-currency-2',
        currency: 'random-currency-2',
        move: 1,
        payout: '—'
      }
    ];

    expect(result).toStrictEqual(expected);
  });
});
