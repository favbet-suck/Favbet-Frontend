import { codeValidate } from './index';

describe('@alf/validators/codeValidate', () => {
  it('should return true for valid value', () => {
    const value = '12345';

    const result = codeValidate(value, '', '', '_');

    const expected = true;

    expect(result).toBe(expected);
  });

  it('should return error message for invalid char', () => {
    const SPECIAL_CHAR = '$';
    const value = '1234_';
    const message = 'random-message';

    const result = codeValidate(value, message, '', SPECIAL_CHAR);

    expect(result).toBe(message);
  });

  it('should return error message for too short value', () => {
    const message = 'validators.minLengthValidator {5}';
    const value = '123';

    const result = codeValidate(value, message, '', '_');

    expect(result).toBe(message);
  });

  it('should return error message for too long value', () => {
    const message = 'validators.maxLengthValidator {5}';
    const value = '123456';

    const result = codeValidate(value, message, '', '_');

    expect(result).toBe(message);
  });
});
