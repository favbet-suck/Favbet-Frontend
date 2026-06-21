import { formatBonusValue } from './index';

describe('formatBonusValue', () => {
  it('Format valid value using format function', () => {
    const value = ['25125'];
    const formatFunction = jest.fn().mockReturnValue('25125');
    const result = formatBonusValue(value, formatFunction);

    expect(result).toBe('25125');
    expect(formatFunction).toHaveBeenCalledWith(value);
  });

  it('Handle invalid value or format', () => {
    const invalidValue = [''];
    const formatFunction = jest.fn().mockImplementation(() => {
      throw new Error('Invalid format');
    });
    console.error = jest.fn();

    const result = formatBonusValue(invalidValue, formatFunction);

    expect(result).toBe(invalidValue);
    expect(console.error).toHaveBeenCalledWith(
      `Invalid value/format pair. Value: ${invalidValue}, format: ${formatFunction}`
    );
  });
});
