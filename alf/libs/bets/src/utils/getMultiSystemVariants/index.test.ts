import { getMultiSystemVariants } from './index';

describe('bets/getMultiSystemVariants', () => {
  it('should return empty array for invalid "listOfVariants"', () => {
    const result = getMultiSystemVariants(1, 1);
    const expected: string[] = [];

    expect(result).toStrictEqual(expected);
  });

  it('should return empty array for empty "listOfVariants"', () => {
    const result = getMultiSystemVariants(1, 1, []);
    const expected: string[] = [];

    expect(result).toStrictEqual(expected);
  });

  it('should return one-item array for nullable "fixedCount"', () => {
    const result = getMultiSystemVariants(1, 0, [2]);
    const expected: string[] = ['2/1'];

    expect(result).toStrictEqual(expected);
  });

  it('should return one-item array for non-nullable "fixedCount"', () => {
    const result = getMultiSystemVariants(1, 1, [2]);
    const expected: string[] = ['1F + 2/0'];

    expect(result).toStrictEqual(expected);
  });
});
