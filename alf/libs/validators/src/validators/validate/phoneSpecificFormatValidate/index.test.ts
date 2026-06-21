import { rePatterns } from '../../../patterns';
import phoneSpecificFormatValidator from './index';

describe('phoneSpecificFormatValidator', () => {
  it('should return validator object with value and message', () => {
    const validator = phoneSpecificFormatValidator('');

    expect(validator).toHaveProperty('value');
    expect(validator).toHaveProperty('message');
    expect(validator.value).toBe(rePatterns.phoneSpecificFormat);
  });

  it('should validate correct phone numbers starting with +2010 to +2019', () => {
    const validator = phoneSpecificFormatValidator('');

    const validNumbers = [
      '+201012345678',
      '+201112345678',
      '+201212345678',
      '+201312345678',
      '+201412345678',
      '+201512345678',
      '+201612345678',
      '+201712345678',
      '+201812345678',
      '+201912345678'
    ];

    validNumbers.forEach((number) => {
      expect(validator.value.test(number)).toBe(true);
    });
  });

  it('should reject invalid phone numbers', () => {
    const validator = phoneSpecificFormatValidator('');

    const invalidNumbers = [
      '+2010123456789',
      '+20101234567',
      '+20091234567890',
      '+20201234567890',
      '+201a123456789',
      '+2010 12345678',
      '+2010-12345678',
      '+10123456789',
      '',
      '+201012345a789',
      '20101234567890',
      '+20101234567'
    ];

    invalidNumbers.forEach((number) => {
      expect(validator.value.test(number)).toBe(false);
    });
  });

  it('should use default message when no message provided', () => {
    const defaultValidator = phoneSpecificFormatValidator('');

    expect(defaultValidator.message).toBe('web.balance.validator.phonenumber');
  });

  it('should use custom message when provided', () => {
    const customMessage = 'Custom validation message';

    const customValidator = phoneSpecificFormatValidator('', customMessage);

    expect(customValidator.message).toBe(customMessage);
  });
});
