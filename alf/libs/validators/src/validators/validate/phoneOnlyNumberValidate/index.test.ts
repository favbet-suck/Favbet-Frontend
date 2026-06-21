import { phoneOnlyNumberValidate } from './index';

describe('@alf/validators/phoneOnlyNumberValidate', () => {
  it('should return true for passed number', () => {
    const data = { number: '123' };
    const result = phoneOnlyNumberValidate(data, undefined);
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should return false for passed string', () => {
    const data = { number: 'invalid 123' };
    const message = 'validator text';
    const result = phoneOnlyNumberValidate(data, message);

    expect(result).toBe(message);
  });
});
