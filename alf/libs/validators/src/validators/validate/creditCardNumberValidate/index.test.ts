import { creditCardNumberValidate } from './index';

describe('util-validators/creditCardNumberValidate', () => {
  const defaultMessage = 'validators.creditCardValidator';

  it('should return default message with default params', () => {
    const value = '1234';

    const result = creditCardNumberValidate(value, defaultMessage, [16]);

    expect(result).toBe(defaultMessage);
  });

  it('should return default message with wrong card number', () => {
    const value = '1234 5678 9012 3456';

    const result = creditCardNumberValidate(value, defaultMessage, [16]);

    expect(result).toBe(defaultMessage);
  });

  it('should return true with valid card number', () => {
    const value = '5351 2901 9888 8142';

    const result = creditCardNumberValidate(value, defaultMessage, [16]);

    expect(result).toBe(true);
  });

  it('should return true when allowedPrefixes contains a matching string prefix', () => {
    const value = '5351 2901 9888 8142';

    const validator = creditCardNumberValidate as unknown as (
      value: string,
      message?: string,
      digitLimits?: number[],
      allowedPrefixes?: (string | number)[]
    ) => true | string;

    const result = validator(value, defaultMessage, [16], ['5351']);

    expect(result).toBe(true);
  });

  it('should return message when allowedPrefixes does not match', () => {
    const value = '5351 2901 9888 8142';

    const validator = creditCardNumberValidate as unknown as (
      value: string,
      message?: string,
      digitLimits?: number[],
      allowedPrefixes?: (string | number)[]
    ) => true | string;

    const result = validator(value, defaultMessage, [16], ['4111']);

    expect(result).toBe(defaultMessage);
  });

  it('should handle numeric allowedPrefixes by converting to strings', () => {
    const value = '5351 2901 9888 8142';

    const validator = creditCardNumberValidate as unknown as (
      value: string,
      message?: string,
      digitLimits?: number[],
      allowedPrefixes?: (string | number)[]
    ) => true | string;

    const result = validator(value, defaultMessage, [16], [5351]);

    expect(result).toBe(true);
  });

  it('should match when allowedPrefixes contains a shorter matching prefix', () => {
    const value = '5351 2901 9888 8142';

    const validator = creditCardNumberValidate as unknown as (
      value: string,
      message?: string,
      digitLimits?: number[],
      allowedPrefixes?: (string | number)[]
    ) => true | string;

    const result = validator(value, defaultMessage, [16], ['53']);

    expect(result).toBe(true);
  });
});
