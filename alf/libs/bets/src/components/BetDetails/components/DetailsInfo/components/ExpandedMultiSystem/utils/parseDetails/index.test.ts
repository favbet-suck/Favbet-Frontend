import { parseDetails } from './index';

describe('libs/bets/BetDetails/DetailsInfo/ExpandedMultiSystem/parseDetails', () => {
  it('should return valid data for mobile view', () => {
    const details = {
      systems: {
        '1/2': { combinations: 'random-combinations', amount: 1 }
      },
      minMaxWins: {
        randomWin: {
          minWin: '0',
          maxWin: '2'
        }
      }
    };
    const result = parseDetails(details, true, 'random-currency');
    const expected = [
      { hits: ['randomWin'], played: ['1/2'] },
      { combinations: ['random-combinations'], min: ['0 random-currency'] },
      { amount: ['1 random-currency'], max: ['2 random-currency'] }
    ];

    expect(result).toStrictEqual(expected);
  });

  it('should return valid data for non-mobile view', () => {
    const details = {
      systems: {
        '1/2': { combinations: 'random-combinations', amount: 1 }
      },
      minMaxWins: {
        randomWin: {
          minWin: '0',
          maxWin: '2'
        }
      }
    };
    const result = parseDetails(details, false, 'random-currency');
    const expected = [
      { played: ['1/2'] },
      { combinations: ['random-combinations'] },
      { amount: ['1 random-currency'] },
      { hits: ['randomWin'] },
      { min: ['0 random-currency'] },
      { max: ['2 random-currency'] }
    ];

    expect(result).toStrictEqual(expected);
  });
});
