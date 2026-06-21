import { compositeValidate } from './index';

describe('libs/validators/src/validators/validate/compositeValidate', () => {
  it('returns empty object when no validators', () => {
    const result = compositeValidate([]);
    const expected = {};

    expect(result).toEqual(expected);
  });

  it('returns an object with one validator validate function', () => {
    const validators = [{ validate: jest.fn(() => 'result1') }];
    const validator = compositeValidate(validators);
    const result = validator.validator_0();
    const expected = 'result1';

    expect(result).toBe(expected);
  });

  it('returns an object with multiple validator validate functions', () => {
    const validators = [
      { validate: jest.fn() },
      { validate: jest.fn() },
      { validate: jest.fn(() => 'result3') }
    ];
    const composition = compositeValidate(validators);
    const result = composition.validator_2();
    const expected = 'result3';

    expect(result).toBe(expected);
  });
});
