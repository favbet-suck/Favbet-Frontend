import { normalizeAmountLimits } from './index';

describe('normalizeAmountLimits', () => {
  it('should return ceil for min and floor for max', () => {
    const result = normalizeAmountLimits(10.3, 100.8);

    expect(result).toEqual({
      min: 11,
      max: 100
    });
  });

  it('should handle integer values correctly', () => {
    const result = normalizeAmountLimits(10, 100);

    expect(result).toEqual({
      min: 10,
      max: 100
    });
  });

  it('should handle zero values', () => {
    const result = normalizeAmountLimits(0, 0);

    expect(result).toEqual({
      min: 0,
      max: 0
    });
  });

  it('should handle very small decimal values', () => {
    const result = normalizeAmountLimits(0.1, 0.9);

    expect(result).toEqual({
      min: 1,
      max: 0
    });
  });

  it('should handle large numbers', () => {
    const result = normalizeAmountLimits(999999.1, 1000000.9);

    expect(result).toEqual({
      min: 1000000,
      max: 1000000
    });
  });
});
