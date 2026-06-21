import { BET_TYPES } from '../../constants';
import { formatType } from './index';

describe('bets/formatType', () => {
  it('pass bet-type "SINGLE"', () => {
    const result = formatType(BET_TYPES.SINGLE);
    const expected = 'single';

    expect(result).toStrictEqual(expected);
  });

  it('pass bet-type "MULTIPLE"', () => {
    const result = formatType(BET_TYPES.MULTIPLE);
    const expected = 'multiple';

    expect(result).toStrictEqual(expected);
  });

  it('pass bet-type "SYSTEM"', () => {
    const result = formatType(BET_TYPES.SYSTEM);
    const expected = 'system';

    expect(result).toStrictEqual(expected);
  });

  it('pass bet-type "MULTI_SYSTEM"', () => {
    const result = formatType(BET_TYPES.MULTI_SYSTEM);
    const expected = 'system';

    expect(result).toStrictEqual(expected);
  });

  it('pass any other', () => {
    const result = formatType('random');
    const expected = 'single';

    expect(result).toStrictEqual(expected);
  });
});
