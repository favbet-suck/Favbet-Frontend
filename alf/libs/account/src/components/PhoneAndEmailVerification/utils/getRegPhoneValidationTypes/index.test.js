import { FORM_VALIDATION_TYPES } from '@namespace/forms';
import getRegPhoneValidationTypes from './index';

describe('libs/account/PhoneAndEmailVerification/getRegPhoneValidationTypes', () => {
  it('should return "phone-number" validator for "loading" equals "false"', () => {
    const result = getRegPhoneValidationTypes({ loading: false });
    const expected = [
      {
        type: FORM_VALIDATION_TYPES.PHONE_NUMBER,
        parameters: [
          'validators.phoneNumberFormatValidator',
          expect.any(Function)
        ]
      }
    ];

    expect(result).toStrictEqual(expected);
  });

  it('should not return "phone-number" validator for "loading" equals "true"', () => {
    const result = getRegPhoneValidationTypes({ loading: true });
    const expected = [];

    expect(result).toStrictEqual(expected);
  });
});
