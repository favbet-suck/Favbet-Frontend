import { getValidator } from '.';

describe('getValidator', () => {
  it('should return type and empty params if validator is a string', () => {
    const input = 'required';
    const result = getValidator(input);
    const expected = ['required', []];

    expect(result).toEqual(expected);
  });

  it('should return type and parameters if validator is an object', () => {
    const input = { type: 'minLength', parameters: [5] };
    const result = getValidator(input);
    const expected = ['minLength', [5]];

    expect(result).toEqual(expected);
  });

  it('should handle empty parameters array', () => {
    const input = { type: 'maxLength', parameters: [] };
    const result = getValidator(input);
    const expected = ['maxLength', []];

    expect(result).toEqual(expected);
  });
});
