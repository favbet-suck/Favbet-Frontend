import { isEmailDomainMisspelled } from './index';

const validDomains = ['gmail.com', 'yahoo.com', 'outlook.com'];

describe('isEmailDomainMisspelled', () => {
  it('returns false for email without @ symbol', () => {
    const result = isEmailDomainMisspelled('invalidemail.com', validDomains);

    expect(result).toEqual(false);
  });

  it('returns false for exact match domain', () => {
    const result = isEmailDomainMisspelled('user@gmail.com', validDomains);

    expect(result).toEqual(false);
  });

  it('returns true for domain with transposed characters', () => {
    const result = isEmailDomainMisspelled('user@gmial.com', validDomains);

    expect(result).toEqual(true);
  });

  it('returns true for domain with 1 character typo', () => {
    const result = isEmailDomainMisspelled('user@gmaill.com', validDomains);

    expect(result).toEqual(true);
  });

  it('returns false for domain with more than 1 character typo', () => {
    const result = isEmailDomainMisspelled('user@gmaikz.com', validDomains);

    expect(result).toEqual(false);
  });

  it('returns true if typo matches another domain', () => {
    const result = isEmailDomainMisspelled('user@yahho.com', validDomains);

    expect(result).toEqual(true);
  });

  it('returns false when input domain is completely different', () => {
    const result = isEmailDomainMisspelled(
      'user@randomdomain.com',
      validDomains
    );

    expect(result).toEqual(false);
  });

  it('returns false for exact match domain with different casing', () => {
    const result = isEmailDomainMisspelled('user@GmAiL.CoM', validDomains);

    expect(result).toEqual(false);
  });

  it('returns true for domain with 1 character typo and different casing', () => {
    const result = isEmailDomainMisspelled('user@GmAil.CoN', validDomains);

    expect(result).toEqual(true);
  });

  it('returns false if exact match is present among similar domains', () => {
    const domains = ['gmail.com', 'gmail.con', 'yahoo.com'];

    const result = isEmailDomainMisspelled('user@gmail.con', domains);

    expect(result).toEqual(false);
  });

  it('returns false if exact match is present among similar domains', () => {
    const domains = ['gmail.com', 'gmail.con', 'yahoo.com'];

    const result = isEmailDomainMisspelled('user@gmail.con', domains);

    expect(result).toEqual(false);
  });
});
