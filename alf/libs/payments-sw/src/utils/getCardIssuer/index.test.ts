import { getCardIssuer } from './index';

describe('getCardIssuer', () => {
  // all values are based on the CARD_TYPE_PARAMETERS constant
  test('should return Visa for Visa card numbers', () => {
    expect(getCardIssuer('4111111111111111')).toBe('Visa');
    expect(getCardIssuer('4123456789012')).toBe('Visa');
  });

  test('should return MasterCard for MasterCard numbers', () => {
    expect(getCardIssuer('5105105105105100')).toBe('MasterCard');
    expect(getCardIssuer('5212345678901234')).toBe('MasterCard');
  });

  test('should return AmEx for American Express numbers', () => {
    expect(getCardIssuer('371449635398431')).toBe('AmEx');
    expect(getCardIssuer('3444444444444444')).toBe('AmEx');
  });

  test('should return Discover for Discover numbers', () => {
    expect(getCardIssuer('6011511111111117')).toBe('Discover');
    expect(getCardIssuer('6011000990139424')).toBe('Discover');
  });

  test('should return JCB for JCB numbers', () => {
    expect(getCardIssuer('3530111333300000')).toBe('JCB');
    expect(getCardIssuer('3528000000000000')).toBe('JCB');
  });

  test('should return CarteBlanche for CarteBlanche numbers', () => {
    expect(getCardIssuer('3000000000000000')).toBe('CarteBlanche');
    expect(getCardIssuer('3012345678901234')).toBe('CarteBlanche');
  });

  test('should return VisaElectron for VisaElectron numbers', () => {
    expect(getCardIssuer('4026000000000000')).toBe('VisaElectron');
    expect(getCardIssuer('4175000000000000')).toBe('VisaElectron');
  });

  test('should return Maestro for Maestro numbers', () => {
    expect(getCardIssuer('5018000000000000')).toBe('Maestro');
    expect(getCardIssuer('6761700000000000')).toBe('Maestro');
  });

  test('should return Null for unrecognized numbers', () => {
    expect(getCardIssuer('1234567890123456')).toBe(null);
    expect(getCardIssuer('9999999999999999')).toBe(null);
  });
});
