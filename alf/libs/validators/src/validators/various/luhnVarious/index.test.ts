import { luhnVarious } from './index';

describe('libs/validators/luhnVarious', () => {
  it('should return false for passed non-numeric parameter', () => {
    const result = luhnVarious('random');
    expect(result).toBeFalsy();
  });

  it('should return true for passed 0', () => {
    const result = luhnVarious('0');
    expect(result).toBeTruthy();
  });

  it('should return false for passed 0', () => {
    const result = luhnVarious('10');
    expect(result).toBeFalsy();
  });
});
