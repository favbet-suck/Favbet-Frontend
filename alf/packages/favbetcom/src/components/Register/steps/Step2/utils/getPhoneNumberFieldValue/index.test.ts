import { getPhoneNumberFieldValue } from '.';

describe('favbetcom/src/components/Register/steps/Step2/utils/getPhoneNumberFieldValue', () => {
  const defaultPhoneCode = '+1';

  it('returns phone number when country matches isoCode', () => {
    const formData = {
      country: 'US',
      phone: {
        number: '2',
        isoCode: 'US'
      }
    };

    const result = getPhoneNumberFieldValue({ formData, defaultPhoneCode });
    const expected = '2';

    expect(result).toBe(expected);
  });

  it('returns default phone code when country does not match isoCode', () => {
    const formData = {
      country: 'CA',
      phone: {
        number: '2',
        isoCode: 'US'
      }
    };

    const result = getPhoneNumberFieldValue({ formData, defaultPhoneCode });
    expect(result).toBe(defaultPhoneCode);
  });

  it('returns default phone code when phone is missing', () => {
    const formData = { country: 'CA' };
    const result = getPhoneNumberFieldValue({ formData, defaultPhoneCode });

    expect(result).toBe(defaultPhoneCode);
  });
});
