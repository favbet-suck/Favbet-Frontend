import { groupTypes } from '.';

describe('libs/bonuses/src/api/getBonusCounters/utils/groupTypes', () => {
  it('should return valid data for "accounting" types', () => {
    const types = ['All', 'JackpotWins'];
    const result = groupTypes(types);
    const expected = [
      { value: 'ACCOUNTING_BONUS_TYPES', types: ['All'] },
      'JackpotWins'
    ];

    expect(result).toStrictEqual(expected);
  });

  it('should return valid data for not "accounting" types', () => {
    const types = ['BonusSystem'];
    const result = groupTypes(types);
    const expected = ['BonusSystem'];

    expect(result).toStrictEqual(expected);
  });

  it('should return only AllTypesBonuses if this type exist', () => {
    const types = ['BonusSystem', 'AllTypesBonuses'];
    const result = groupTypes(types);
    const expected = ['AllTypesBonuses'];

    expect(result).toStrictEqual(expected);
  });

  it('should return AllTypesBonuses and JackpotWins if these types exist', () => {
    const types = ['BonusSystem', 'AllTypesBonuses', 'JackpotWins'];
    const result = groupTypes(types);
    const expected = ['AllTypesBonuses', 'JackpotWins'];

    expect(result).toStrictEqual(expected);
  });
});
