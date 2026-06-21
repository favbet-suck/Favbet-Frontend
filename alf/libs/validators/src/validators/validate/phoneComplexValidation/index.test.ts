import { phoneComplexValidation } from './index';

describe('libs/validators/phoneComplexValidation', () => {
  it('should return "required" error message for passed "required" field', () => {
    const ISO_CODE = 'UA';
    const NUMBER = '380';
    const value = { isoCode: ISO_CODE, number: NUMBER };
    const countries = [{ phoneCode: '380', iso1Code: ISO_CODE }];
    const data = { countries };
    const rules = { required: true };
    const result = phoneComplexValidation(value, data, rules);
    const expected = 'validators.requiredValidator';

    expect(result).toBe(expected);
  });

  it('should not return "true" for valid number', () => {
    const ISO_CODE = 'UA';
    const NUMBER = '380';
    const countries = [{ phoneCode: '380', iso1Code: ISO_CODE }];
    const value = { isoCode: ISO_CODE, number: NUMBER };
    const data = { countries };
    const rules = {};
    const result = phoneComplexValidation(value, data, rules);
    const expected = true;

    expect(result).toBe(expected);
  });

  it('should return "minLength" error message for too short number', () => {
    const ISO_CODE = 'UA';
    const NUMBER = '380';
    const countries = [{ phoneCode: '380', iso1Code: ISO_CODE }];
    const value = { isoCode: ISO_CODE, number: NUMBER };
    const data = { countries };
    const rules = { minLength: 1 };
    const result = phoneComplexValidation(value, data, rules);
    const expected = 'validators.minLengthValidator {1}';

    expect(result).toBe(expected);
  });

  it('should return "maxLength" error message for too long number', () => {
    const ISO_CODE = 'UA';
    const NUMBER = '38012';
    const countries = [{ phoneCode: '380', iso1Code: ISO_CODE }];
    const data = { countries };
    const value = { isoCode: ISO_CODE, number: NUMBER };
    const rules = { maxLength: 1 };
    const result = phoneComplexValidation(value, data, rules);
    const expected = 'validators.maxLengthValidator {1}';

    expect(result).toBe(expected);
  });
});
