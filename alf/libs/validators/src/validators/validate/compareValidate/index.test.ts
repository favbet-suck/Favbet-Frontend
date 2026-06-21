import { compareValidate } from './index';

describe('util-validators/compareValidate', () => {
  it('should validate with true', () => {
    const value = 'test';

    const mockCompareWith = jest.fn(() => value);

    const result = compareValidate(value, mockCompareWith);

    expect(result).toBe(true);
  });

  it('should validate with false', () => {
    const value = 'test';
    const message = 'test message';
    const invalidValue = 'fake';

    const mockCompareWith = jest.fn(() => invalidValue);

    const result = compareValidate(value, mockCompareWith, message);

    expect(result).toBe(message);
  });

  it('should validate with inverse', () => {
    const value = 'test';
    const message = 'test message';
    const invalidValue = true;

    const mockCompareWith = jest.fn(() => invalidValue);

    const inverse = true;

    const result = compareValidate(value, mockCompareWith, message, inverse);

    expect(result).toBe(true);
  });

  it('should return true when fieldValue is null', () => {
    const mockCompareWith = jest.fn(() => 'second value');

    expect(compareValidate(null as unknown as string, mockCompareWith)).toBe(
      true
    );
  });

  it('should return true when compareValue is null', () => {
    const mockCompareWith = jest.fn(() => null);

    expect(compareValidate('value', mockCompareWith)).toBe(true);
  });

  it('should return true when fieldValue and compareValue are null', () => {
    const mockCompareWith = jest.fn(() => null);

    expect(compareValidate(null as unknown as string, mockCompareWith)).toBe(
      true
    );
  });
});
