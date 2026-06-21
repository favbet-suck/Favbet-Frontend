import getPhoneFielfValidationTypes from './index';

describe('libs/accounts/ChangePhoneNumber/getPhoneFieldValidationTypes', () => {
  it('should return "MIN_LENGTH_AND_CHECKPHONE_VALIDATOR" for "RO"', () => {
    const result = getPhoneFielfValidationTypes('RO');
    const expected = {
      type: 'min-length-and-checkphone-validator'
    };

    expect(result).toEqual(
      expect.arrayContaining([expect.objectContaining(expected)])
    );
  });

  it('should return "PHONE_ONLY_NUMBER" for others', () => {
    const result = getPhoneFielfValidationTypes('UA');
    const expected = 'phone-only-number';

    expect(result).toEqual(expect.arrayContaining([expected]));
  });
});
