import { validListValueValidator } from '.';

describe('packages/romania/src/components/Register/steps/PersonalInfo/InfoForm/validators/validListValueValidator', () => {
  it('should be passed by existing item', () => {
    const items = ['randomA'];
    const validator = validListValueValidator(undefined, { list: items });
    const result = validator.validate('randomA');
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should return a message for not existed item', () => {
    const items = ['randomA'];
    const MESSAGE = 'random message';
    const validator = validListValueValidator(MESSAGE, { list: items });
    const result = validator.validate('invalid-item');
    const expected = 'random message';

    expect(result).toBe(expected);
  });
});
