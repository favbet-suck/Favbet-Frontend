import { checkBetsMask } from './index';

describe('libs/bets/utils/checkBetsMask', () => {
  it('should return "cashout" status', () => {
    const translate = (value: string) => value;
    const result = checkBetsMask(32768, undefined, translate);
    const expected = {
      cardResult: 'cashout',
      cardResultText: 'bets.betsSport.status.cashout'
    };

    expect(result).toStrictEqual(expected);
  });

  it('should return "risk free" status', () => {
    const translate = (value: string) => value;
    const result = checkBetsMask(768, undefined, translate);
    const expected = { riskFree: true };

    expect(result).toStrictEqual(expected);
  });

  it('should return fallback', () => {
    const cardResult = 'random-card-result';
    const translate = (value: string) => value;
    const riskFree = true;
    const result = checkBetsMask(0, cardResult, translate, riskFree);
    const expected = {
      riskFree,
      cardResult,
      cardResultText: `bets.betsSport.status.${cardResult}`
    };

    expect(result).toStrictEqual(expected);
  });
});
