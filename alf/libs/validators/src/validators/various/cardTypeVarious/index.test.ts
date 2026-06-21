import { cardTypeVarious } from './index';

describe('libs/validators/cardTypeVarious', () => {
  it('should return true for Visa prefix', () => {
    const result = cardTypeVarious('4');
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should return false for nonexistent prefix', () => {
    const result = cardTypeVarious('000');
    const expected = false;

    expect(result).toBe(expected);
  });

  it('should return false for empty string', () => {
    const result = cardTypeVarious('');
    const expected = false;

    expect(result).toBe(expected);
  });
});
