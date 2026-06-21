import { inputValidator } from '.';

describe('inputValidator', () => {
  const phoneCodes = [
    { iso1Code: 'US', phoneCode: '1' },
    { iso1Code: 'GB', phoneCode: '44' }
  ];

  it('returns true when preventCodeChange is false', () => {
    const validator = inputValidator({
      preventCodeChange: false,
      phoneCodes,
      defaultCountry: 'US'
    });
    const result = validator('+441234567890');
    const expected = true;

    expect(result).toBe(expected);
  });

  it('returns true when number starts with the correct phone code', () => {
    const validator = inputValidator({
      preventCodeChange: true,
      phoneCodes,
      defaultCountry: 'GB'
    });
    const result = validator('+441234567890');
    const expected = true;

    expect(result).toBe(expected);
  });

  it('returns false when number does not start with the correct phone code', () => {
    const validator = inputValidator({
      preventCodeChange: true,
      phoneCodes,
      defaultCountry: 'US'
    });
    const result = validator('+441234567890');
    const expected = false;

    expect(result).toBe(expected);
  });

  it('returns false if code is not found in phoneCodes', () => {
    const validator = inputValidator({
      preventCodeChange: true,
      phoneCodes,
      defaultCountry: 'FR'
    });
    const result = validator('+331234567890');
    const expected = false;

    expect(result).toBe(expected);
  });
});
