import { normalizeTokenData } from './index';

describe('normalizeTokenData', () => {
  it('returns the same object when no special fields are present', () => {
    const data = {
      name: 'John Doe',
      email: 'john@example.com',
      amount: 100
    };

    expect(normalizeTokenData(data)).toEqual(data);
  });

  it('normalizes phoneNumber by removing spaces and leading +', () => {
    const data = {
      phoneNumber: '+1 234 567 8900',
      name: 'John Doe'
    };

    const expected = {
      phoneNumber: '12345678900',
      name: 'John Doe'
    };

    expect(normalizeTokenData(data)).toEqual(expected);
  });

  it('normalizes phoneNumber with only spaces', () => {
    const data = {
      phoneNumber: '1 234 567 8900'
    };

    const expected = {
      phoneNumber: '12345678900'
    };

    expect(normalizeTokenData(data)).toEqual(expected);
  });

  it('normalizes phoneNumber with only leading +', () => {
    const data = {
      phoneNumber: '+12345678900'
    };

    const expected = {
      phoneNumber: '12345678900'
    };

    expect(normalizeTokenData(data)).toEqual(expected);
  });

  it('normalizes cardNumber by removing spaces', () => {
    const data = {
      cardNumber: '1234 5678 9012 3456',
      name: 'John Doe'
    };

    const expected = {
      cardNumber: '1234567890123456',
      name: 'John Doe'
    };

    expect(normalizeTokenData(data)).toEqual(expected);
  });

  it('normalizes iban by removing spaces', () => {
    const data = {
      iban: 'GB82 WEST 1234 5698 7654 32',
      name: 'John Doe'
    };

    const expected = {
      iban: 'GB82WEST12345698765432',
      name: 'John Doe'
    };

    expect(normalizeTokenData(data)).toEqual(expected);
  });

  it('normalizes multiple special fields in the same object', () => {
    const data = {
      phoneNumber: '+1 234 567 8900',
      cardNumber: '1234 5678 9012 3456',
      iban: 'GB82 WEST 1234 5698 7654 32',
      name: 'John Doe'
    };

    const expected = {
      phoneNumber: '12345678900',
      cardNumber: '1234567890123456',
      iban: 'GB82WEST12345698765432',
      name: 'John Doe'
    };

    expect(normalizeTokenData(data)).toEqual(expected);
  });

  it('handles empty strings correctly', () => {
    const data = {
      phoneNumber: '',
      cardNumber: '',
      iban: '',
      name: ''
    };

    const expected = {
      phoneNumber: '',
      cardNumber: '',
      iban: '',
      name: ''
    };

    expect(normalizeTokenData(data)).toEqual(expected);
  });

  it('handles empty object', () => {
    const data = {};

    expect(normalizeTokenData(data)).toEqual({});
  });

  it('handles object with only special fields', () => {
    const data = {
      phoneNumber: '+1 234 567 8900',
      cardNumber: '1234 5678 9012 3456',
      iban: 'GB82 WEST 1234 5698 7654 32'
    };

    const expected = {
      phoneNumber: '12345678900',
      cardNumber: '1234567890123456',
      iban: 'GB82WEST12345698765432'
    };

    expect(normalizeTokenData(data)).toEqual(expected);
  });
});
