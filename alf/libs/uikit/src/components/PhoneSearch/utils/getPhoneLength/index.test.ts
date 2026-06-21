import getPhoneLength from './index';

describe('uikit/PhoneSearch/getPhoneLength', () => {
  it('pass "isoCode" equals "UA"', () => {
    const result = getPhoneLength('UA', '380');
    expect(result).toBe(13);
  });

  it('pass "isoCode" equals "RO"', () => {
    const result = getPhoneLength('RO', '642');
    expect(result).toBe(13);
  });

  it('pass "isoCode" equals "HR"', () => {
    const result = getPhoneLength('RO', '348');
    expect(result).toBe(13);
  });

  it('pass "isoCode" equals "BR"', () => {
    const result = getPhoneLength('BR', '076');
    expect(result).toBe(15);
  });

  it('pass "isoCode" equals "BW"', () => {
    const result = getPhoneLength('BW', '072');
    expect(result).toBe(16);
  });
});
