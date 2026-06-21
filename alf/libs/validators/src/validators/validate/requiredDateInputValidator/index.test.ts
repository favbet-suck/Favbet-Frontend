import { requiredDateInputValidator } from '.';

describe('libs/validators/src/validators/validate/requiredDateInputValidator', () => {
  const defaultMessage = 'validators.requiredValidator';

  it('returns default message for empty string', () => {
    const result = requiredDateInputValidator('', defaultMessage);
    expect(result).toBe(defaultMessage);
  });

  it('returns default message for "2025-07-08"', () => {
    const result = requiredDateInputValidator('2025-07-08', defaultMessage);
    expect(result).toBe(defaultMessage);
  });

  it('returns default message for "07/"', () => {
    const result = requiredDateInputValidator('07/', defaultMessage);
    expect(result).toBe(defaultMessage);
  });

  it('returns default message for "07"', () => {
    const result = requiredDateInputValidator('07', defaultMessage);
    expect(result).toBe(defaultMessage);
  });

  it('returns true for "07/08"', () => {
    const result = requiredDateInputValidator('07/08', defaultMessage);
    const expected = true;

    expect(result).toBe(expected);
  });

  it('returns true for "abc/def"', () => {
    const result = requiredDateInputValidator('abc/def', defaultMessage);
    const expected = true;

    expect(result).toBe(expected);
  });
});
