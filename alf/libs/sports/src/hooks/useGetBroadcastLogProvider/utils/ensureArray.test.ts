import { ensureArray } from './ensureArray';

describe('ensureArray', () => {
  it('should return first argument if it is an array', async () => {
    const result = ensureArray([1, 2, 3]);

    expect(result).toEqual([1, 2, 3]);
  });

  it('should wrap first argument into an array if it is not an array', () => {
    const result = ensureArray(1);

    expect(result).toEqual([1]);
  });
});
