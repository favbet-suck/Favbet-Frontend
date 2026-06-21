import util from './filterByNumbers';

describe('sports/useFetchEvents/filterByNumbers', () => {
  it('pass valid items only', () => {
    const result = util(['1', '2']);
    expect(result).toStrictEqual([1, 2]);
  });

  it('pass "0" as array item', () => {
    const result = util(['1', '0']);
    expect(result).toStrictEqual([1, 0]);
  });

  it('should return empty array for undefined', () => {
    const result = util(undefined);
    expect(result).toStrictEqual([]);
  });

  it('should return empty array for null', () => {
    const result = util(null);
    expect(result).toStrictEqual([]);
  });
});
