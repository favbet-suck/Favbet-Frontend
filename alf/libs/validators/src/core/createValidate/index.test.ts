import createValidate from '.';

const minLengthCheck = (value: string, minLength: number) =>
  value.length >= minLength || 'random-error-message';

describe('libs/validators/src/core/createValidate', () => {
  it('should return true when value passes the validation', () => {
    const validateFn = createValidate(minLengthCheck)(5);
    const result = validateFn.validate('hello');
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should return error message when value validation fails', () => {
    const validateFn = createValidate(minLengthCheck)(5);
    const result = validateFn.validate('hi');
    const expected = 'random-error-message';

    expect(result).toBe(expected);
  });
});
